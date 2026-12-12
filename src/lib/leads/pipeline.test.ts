import { describe, expect, it, vi } from 'vitest';
import { handleLead, MESSAGES, type LeadContext, type LeadDeps } from './pipeline';
import { leadSchema } from './schema';
import { confirmationEmail, escapeHtml, teamEmail } from './email';

const ORIGIN = 'https://grittrix.com';
const ctx = (over: Partial<LeadContext> = {}): LeadContext => ({
  ip: '1.2.3.4',
  origin: ORIGIN,
  contentType: 'application/json',
  allowedOrigins: [ORIGIN],
  ...over,
});

const deps = (over: Partial<LeadDeps> = {}): LeadDeps => ({
  rateLimit: vi.fn(async () => true),
  verifyTurnstile: vi.fn(async () => true),
  store: vi.fn(async () => {}),
  notifyTeam: vi.fn(async () => {}),
  confirmSender: vi.fn(async () => {}),
  ...over,
});

const contact = {
  type: 'contact',
  name: 'Amina Nakato',
  email: 'Amina@Example.com',
  phone: '+256 700 000000',
  message: 'We need a website for our clinic in Ntinda.',
  website: '',
  turnstileToken: 'tok',
};

const estimate = {
  type: 'estimate',
  name: 'Okello James',
  email: 'okello@example.com',
  services: ['website-development', 'ai-solutions'],
  budget: '1m-4m',
  timeline: '1-3-months',
  turnstileToken: 'tok',
};

const job = {
  type: 'job',
  name: 'Sarah Achieng',
  email: 'sarah@example.com',
  jobId: 'ui-ux-designer',
  portfolioUrl: 'https://behance.net/sarah',
  message: 'I have designed mobile apps for three Kampala startups.',
  turnstileToken: 'tok',
};

describe('handleLead: happy paths', () => {
  it.each([
    ['contact', contact],
    ['consultation', { ...contact, type: 'consultation', service: 'ai-solutions' }],
    ['demo', { ...contact, type: 'demo' }],
    ['estimate', estimate],
    ['job', job],
  ])('accepts a valid %s submission, stores it and sends both emails', async (_, body) => {
    const d = deps();
    const res = await handleLead(body, ctx(), d);
    expect(res).toEqual({ status: 200, body: { ok: true } });
    expect(d.store).toHaveBeenCalledOnce();
    expect(d.notifyTeam).toHaveBeenCalledOnce();
    expect(d.confirmSender).toHaveBeenCalledOnce();
  });

  it('normalises the email address', async () => {
    const d = deps();
    await handleLead(contact, ctx(), d);
    expect(vi.mocked(d.store).mock.calls[0][0].email).toBe('amina@example.com');
  });
});

describe('handleLead: CSRF and request checks', () => {
  it('rejects a missing Origin header', async () => {
    const d = deps();
    const res = await handleLead(contact, ctx({ origin: null }), d);
    expect(res.status).toBe(403);
    expect(d.store).not.toHaveBeenCalled();
  });

  it('rejects a foreign origin', async () => {
    const res = await handleLead(contact, ctx({ origin: 'https://evil.example' }), deps());
    expect(res).toMatchObject({ status: 403, body: { error: MESSAGES.origin } });
  });

  it('rejects non-JSON bodies (form posts from other sites)', async () => {
    const res = await handleLead(contact, ctx({ contentType: 'application/x-www-form-urlencoded' }), deps());
    expect(res.status).toBe(415);
  });
});

describe('handleLead: abuse protection', () => {
  it('returns 429 when rate limited, before doing any work', async () => {
    const d = deps({ rateLimit: vi.fn(async () => false) });
    const res = await handleLead(contact, ctx(), d);
    expect(res.status).toBe(429);
    expect(d.verifyTurnstile).not.toHaveBeenCalled();
    expect(d.store).not.toHaveBeenCalled();
  });

  it('silently accepts but drops honeypot submissions', async () => {
    const d = deps();
    const res = await handleLead({ ...contact, website: 'http://spam.example' }, ctx(), d);
    expect(res).toEqual({ status: 200, body: { ok: true } });
    expect(d.store).not.toHaveBeenCalled();
    expect(d.notifyTeam).not.toHaveBeenCalled();
    expect(d.verifyTurnstile).not.toHaveBeenCalled();
  });

  it('rejects a failed Turnstile check', async () => {
    const d = deps({ verifyTurnstile: vi.fn(async () => false) });
    const res = await handleLead(contact, ctx(), d);
    expect(res).toMatchObject({ status: 400, body: { error: MESSAGES.captcha } });
    expect(d.store).not.toHaveBeenCalled();
  });

  it('passes the token and IP to Turnstile', async () => {
    const d = deps();
    await handleLead(contact, ctx(), d);
    expect(d.verifyTurnstile).toHaveBeenCalledWith('tok', '1.2.3.4');
  });
});

describe('handleLead: validation', () => {
  it('returns field errors for bad input', async () => {
    const res = await handleLead({ ...contact, name: 'A', email: 'nope', message: 'short' }, ctx(), deps());
    expect(res.status).toBe(400);
    if (res.status !== 400) return;
    expect(Object.keys(res.body.fields ?? {})).toEqual(expect.arrayContaining(['name', 'email', 'message']));
  });

  it('rejects an unknown form type', async () => {
    const res = await handleLead({ ...contact, type: 'newsletter' }, ctx(), deps());
    expect(res.status).toBe(400);
  });

  it('rejects an estimate with no services, budget or timeline', async () => {
    const res = await handleLead({ ...estimate, services: [], budget: '', timeline: '' }, ctx(), deps());
    expect(res.status).toBe(400);
    if (res.status !== 400) return;
    expect(res.body.fields).toMatchObject({ services: expect.any(String), budget: expect.any(String), timeline: expect.any(String) });
  });

  it('rejects an invalid phone number and portfolio link', async () => {
    const res = await handleLead({ ...job, phone: 'call me', portfolioUrl: 'my site' }, ctx(), deps());
    expect(res.status).toBe(400);
    if (res.status !== 400) return;
    expect(res.body.fields).toMatchObject({ phone: expect.any(String), portfolioUrl: expect.any(String) });
  });

  it('rejects a null body', async () => {
    expect((await handleLead(null, ctx(), deps())).status).toBe(400);
  });
});

describe('handleLead: delivery failures', () => {
  it('still succeeds if storage fails but the team email is sent', async () => {
    const d = deps({ store: vi.fn(async () => Promise.reject(new Error('db down'))) });
    const res = await handleLead(contact, ctx(), d);
    expect(res.status).toBe(200);
  });

  it('still succeeds if the team email fails but the lead is stored', async () => {
    const d = deps({ notifyTeam: vi.fn(async () => Promise.reject(new Error('resend down'))) });
    expect((await handleLead(contact, ctx(), d)).status).toBe(200);
  });

  it('fails with 500 only if the lead is neither stored nor emailed', async () => {
    const d = deps({
      store: vi.fn(async () => Promise.reject(new Error('db down'))),
      notifyTeam: vi.fn(async () => Promise.reject(new Error('resend down'))),
    });
    const res = await handleLead(contact, ctx(), d);
    expect(res).toMatchObject({ status: 500, body: { error: MESSAGES.failed } });
    expect(d.confirmSender).not.toHaveBeenCalled();
  });

  it('does not fail the request when only the confirmation email fails', async () => {
    const d = deps({ confirmSender: vi.fn(async () => Promise.reject(new Error('bounce'))) });
    expect((await handleLead(contact, ctx(), d)).status).toBe(200);
  });
});

describe('emails', () => {
  it('escapes HTML from user input', () => {
    expect(escapeHtml('<script>"x"&\'y\'</script>')).toBe('&lt;script&gt;&quot;x&quot;&amp;&#39;y&#39;&lt;/script&gt;');
    const lead = leadSchema.parse({ ...contact, name: '<b>Bad</b> Actor' });
    const mail = teamEmail(lead);
    expect(mail.html).not.toContain('<b>Bad</b>');
    expect(mail.html).toContain('&lt;b&gt;Bad&lt;/b&gt;');
  });

  it('lists estimate answers with readable labels', () => {
    const mail = teamEmail(leadSchema.parse(estimate));
    expect(mail.subject).toBe('Project estimate: Okello James');
    expect(mail.text).toContain('Needs: Website, AI or automation');
    expect(mail.text).toContain('Budget: UGX 1M to 4M');
    expect(mail.text).toContain('Timeline: In 1 to 3 months');
  });

  it('names the role in job application emails', () => {
    expect(teamEmail(leadSchema.parse(job)).text).toContain('Role: UI/UX Designer');
  });

  it('greets the sender by first name and offers WhatsApp', () => {
    const mail = confirmationEmail(leadSchema.parse(contact));
    expect(mail.html).toContain('Thanks, Amina.');
    expect(mail.html).toContain('https://wa.me/256756693840');
  });
});
