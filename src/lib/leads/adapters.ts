// Real implementations of the pipeline's dependencies: Supabase, Resend,
// Cloudflare Turnstile and a rate limiter. Server-only.
import { createHash } from 'node:crypto';
import type { Lead } from './schema';
import type { LeadDeps } from './pipeline';
import { confirmationEmail, teamEmail } from './email';
import { EMAIL_LOGO_CID, EMAIL_LOGO_PNG_BASE64 } from './email-logo';
import { site } from '@/lib/site';

const env = (k: string) => process.env[k]?.trim() || '';

export function hashIp(ip: string) {
  return createHash('sha256').update(`${env('IP_HASH_SALT') || 'grittrix'}:${ip}`).digest('hex').slice(0, 32);
}

// --- Rate limit: 5 submissions per IP per 10 minutes. -----------------------
// In-memory first (fast, per instance), then Supabase (shared across instances).
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;
const hits = new Map<string, number[]>();

export function memoryRateLimit(ip: string, now = Date.now()) {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= LIMIT) {
    hits.set(ip, recent);
    return false;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // keep memory bounded
  return true;
}

async function supabaseRecentCount(ipHash: string) {
  const url = env('SUPABASE_URL');
  const key = env('SUPABASE_SERVICE_ROLE_KEY');
  if (!url || !key) return 0;
  const since = new Date(Date.now() - WINDOW_MS).toISOString();
  const res = await fetch(`${url}/rest/v1/leads?select=id&ip_hash=eq.${ipHash}&created_at=gte.${since}`, {
    method: 'HEAD',
    headers: { apikey: key, Authorization: `Bearer ${key}`, Prefer: 'count=exact' },
    cache: 'no-store',
  });
  const range = res.headers.get('content-range'); // e.g. "*/3"
  return Number(range?.split('/')[1] ?? 0) || 0;
}

// --- Turnstile ----------------------------------------------------------------
async function verifyTurnstile(token: string, ip: string) {
  const secret = env('TURNSTILE_SECRET_KEY');
  if (!secret) {
    // Not set up yet: let the lead through. The honeypot field, the rate limit
    // and the origin check still apply. Add the keys to turn the check on.
    if (process.env.NODE_ENV === 'production') console.warn('[leads] Turnstile is not configured; skipping the bot check');
    return true;
  }
  if (!token) return false;
  const body = new URLSearchParams({ secret, response: token, remoteip: ip });
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
  const data = (await res.json()) as { success?: boolean };
  return data.success === true;
}

// --- Supabase -----------------------------------------------------------------
// The row stored for a lead. Contact fields and attribution get their own
// columns; everything form-specific (budget, timeline, role...) goes in details.
export function leadRow(lead: Lead, ipHash: string) {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { website, turnstileToken, type, name, email, phone, company, message, sourcePage, landingPage, referrer, utm, ...details } = lead;
  const serviceInterest =
    lead.type === 'estimate' ? lead.services : lead.type !== 'job' && lead.service ? [lead.service] : [];
  return {
    type,
    name,
    email,
    phone: phone || null,
    company: company || null,
    message: message || null,
    details,
    source_page: sourcePage || null,
    landing_page: landingPage || null,
    referrer: referrer || null,
    utm,
    service_interest: serviceInterest,
    ip_hash: ipHash,
  };
}

async function store(lead: Lead, meta: { ip: string }) {
  const url = env('SUPABASE_URL');
  const key = env('SUPABASE_SERVICE_ROLE_KEY');
  if (!url || !key) throw new Error('Supabase is not configured');
  const res = await fetch(`${url}/rest/v1/leads`, {
    method: 'POST',
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify(leadRow(lead, hashIp(meta.ip))),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`Supabase insert failed: ${res.status} ${await res.text()}`);
}

// --- Resend -------------------------------------------------------------------
async function sendEmail(msg: { to: string; subject: string; html: string; text: string; replyTo?: string }) {
  const key = env('RESEND_API_KEY');
  if (!key) throw new Error('Resend is not configured');
  const from = env('EMAIL_FROM') || `Grittrix <${site.email}>`;
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to: [msg.to],
      subject: msg.subject,
      html: msg.html,
      text: msg.text,
      // Logo travels inside the email, so it shows without "Display images".
      attachments: [{ filename: 'grittrix-logo.png', content: EMAIL_LOGO_PNG_BASE64, content_id: EMAIL_LOGO_CID, content_type: 'image/png' }],
      ...(msg.replyTo ? { reply_to: msg.replyTo } : {}),
    }),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`Resend failed: ${res.status} ${await res.text()}`);
}

export const liveDeps: LeadDeps = {
  rateLimit: async (ip) => {
    if (!memoryRateLimit(ip)) return false;
    try {
      return (await supabaseRecentCount(hashIp(ip))) < LIMIT;
    } catch {
      return true; // a failed count check must not block real customers
    }
  },
  verifyTurnstile,
  store,
  notifyTeam: (lead) => sendEmail({ to: env('LEADS_TO') || site.email, replyTo: lead.email, ...teamEmail(lead) }),
  confirmSender: (lead) => sendEmail({ to: lead.email, replyTo: site.email, ...confirmationEmail(lead) }),
  log: (msg, err) => console.error(`[leads] ${msg}`, err ?? ''),
};
