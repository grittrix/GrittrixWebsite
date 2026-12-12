// The one pipeline every form goes through:
// origin check -> rate limit -> validate -> honeypot -> Turnstile -> store -> email.
import { fieldErrors, leadSchema, type Lead } from './schema';

export type LeadContext = {
  ip: string;
  origin: string | null;
  contentType: string | null;
  allowedOrigins: string[];
};

export type LeadDeps = {
  rateLimit: (ip: string) => Promise<boolean>; // true = allowed
  verifyTurnstile: (token: string, ip: string) => Promise<boolean>;
  store: (lead: Lead, meta: { ip: string }) => Promise<void>;
  notifyTeam: (lead: Lead) => Promise<void>;
  confirmSender: (lead: Lead) => Promise<void>;
  log?: (msg: string, err?: unknown) => void;
};

export type LeadResult =
  | { status: 200; body: { ok: true } }
  | { status: 400; body: { ok: false; error: string; fields?: Record<string, string> } }
  | { status: 403 | 415 | 429 | 500; body: { ok: false; error: string } };

export const MESSAGES = {
  origin: 'This form can only be sent from grittrix.com.',
  contentType: 'Unsupported request.',
  rate: 'Too many messages from your connection. Please wait a few minutes, or reach us on WhatsApp.',
  invalid: 'Please check the highlighted fields.',
  captcha: 'We could not confirm you are human. Please try again.',
  failed: 'Your message could not be sent. Please try again, or reach us on WhatsApp.',
} as const;

export async function handleLead(raw: unknown, ctx: LeadContext, deps: LeadDeps): Promise<LeadResult> {
  const log = deps.log ?? (() => {});

  // CSRF: browsers always send Origin on cross-site POSTs, and a JSON body
  // cannot be sent cross-site without a CORS preflight we never approve.
  if (!ctx.origin || !ctx.allowedOrigins.includes(ctx.origin)) {
    return { status: 403, body: { ok: false, error: MESSAGES.origin } };
  }
  if (!ctx.contentType?.toLowerCase().startsWith('application/json')) {
    return { status: 415, body: { ok: false, error: MESSAGES.contentType } };
  }

  if (!(await deps.rateLimit(ctx.ip))) {
    return { status: 429, body: { ok: false, error: MESSAGES.rate } };
  }

  const parsed = leadSchema.safeParse(raw);
  if (!parsed.success) {
    return { status: 400, body: { ok: false, error: MESSAGES.invalid, fields: fieldErrors(parsed.error) } };
  }
  const lead = parsed.data;

  // Honeypot filled: pretend success so bots learn nothing.
  if (lead.website) {
    log('honeypot triggered');
    return { status: 200, body: { ok: true } };
  }

  if (!(await deps.verifyTurnstile(lead.turnstileToken, ctx.ip))) {
    return { status: 400, body: { ok: false, error: MESSAGES.captcha } };
  }

  // Store and notify independently: if one fails, the other still captures the lead.
  const [stored, notified] = await Promise.allSettled([deps.store(lead, { ip: ctx.ip }), deps.notifyTeam(lead)]);
  if (stored.status === 'rejected') log('lead store failed', stored.reason);
  if (notified.status === 'rejected') log('team notification failed', notified.reason);

  if (stored.status === 'rejected' && notified.status === 'rejected') {
    return { status: 500, body: { ok: false, error: MESSAGES.failed } };
  }

  try {
    await deps.confirmSender(lead);
  } catch (err) {
    log('confirmation email failed', err); // the lead is safe; don't fail the request
  }

  return { status: 200, body: { ok: true } };
}
