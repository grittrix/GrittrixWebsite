import { describe, expect, it } from 'vitest';
import { leadSchema } from './schema';
import { leadRow } from './adapters';
import { leadRows } from './email';
import { gscToken } from '@/lib/site';

const base = { name: 'Amina Nakato', email: 'amina@example.com', phone: '', company: '' };

describe('lead attribution', () => {
  it('accepts source page, landing page, referrer and UTM tags', () => {
    const lead = leadSchema.parse({
      ...base,
      type: 'contact',
      message: 'We need a website for our clinic.',
      sourcePage: '/services/website-development',
      landingPage: '/',
      referrer: 'https://www.google.com/',
      utm: { source: 'facebook', medium: 'paid', campaign: 'dec-launch' },
    });
    expect(lead.utm).toEqual({ source: 'facebook', medium: 'paid', campaign: 'dec-launch' });
    expect(lead.sourcePage).toBe('/services/website-development');
  });

  it('defaults attribution to empty when a form sends none', () => {
    const lead = leadSchema.parse({ ...base, type: 'contact', message: 'Hello there, quick question.' });
    expect(lead.utm).toEqual({});
    expect(lead.sourcePage).toBe('');
  });

  it('rejects unknown UTM keys and over-long values', () => {
    const msg = 'Hello there, quick question.';
    expect(leadSchema.safeParse({ ...base, type: 'contact', message: msg, utm: { evil: 'x' } }).success).toBe(false);
    expect(leadSchema.safeParse({ ...base, type: 'contact', message: msg, utm: { source: 'x'.repeat(151) } }).success).toBe(false);
  });
});

describe('leadRow', () => {
  it('stores attribution and service interest in their own columns', () => {
    const lead = leadSchema.parse({
      ...base,
      type: 'estimate',
      services: ['website-development', 'mobile-app-development'],
      budget: '1m-4m',
      timeline: '1-month',
      sourcePage: '/estimate',
      utm: { source: 'google' },
    });
    const row = leadRow(lead, 'hash');
    expect(row.service_interest).toEqual(['website-development', 'mobile-app-development']);
    expect(row.source_page).toBe('/estimate');
    expect(row.utm).toEqual({ source: 'google' });
    expect(row.details).toEqual({ services: ['website-development', 'mobile-app-development'], budget: '1m-4m', timeline: '1-month' });
    expect(row).not.toHaveProperty('turnstileToken');
    expect(row).not.toHaveProperty('website');
  });

  it('uses the chosen service for contact forms and nothing for job applications', () => {
    const contact = leadSchema.parse({ ...base, type: 'consultation', service: 'ai-solutions', message: 'Can you automate our invoicing?' });
    expect(leadRow(contact, 'h').service_interest).toEqual(['ai-solutions']);
    const job = leadSchema.parse({ ...base, type: 'job', jobId: 'ui-ux-designer', message: 'I design mobile apps and would love to join.' });
    expect(leadRow(job, 'h').service_interest).toEqual([]);
  });
});

describe('team email', () => {
  it('shows where the lead came from and when', () => {
    const lead = leadSchema.parse({
      ...base,
      type: 'contact',
      message: 'We need a website for our clinic.',
      sourcePage: '/pricing',
      landingPage: '/',
      utm: { source: 'tiktok', campaign: 'launch' },
    });
    const rows = Object.fromEntries(leadRows(lead));
    expect(rows['Sent from']).toMatch(/\/pricing$/);
    expect(rows['First page']).toMatch(/\/$/);
    expect(rows.Campaign).toBe('source=tiktok, campaign=launch');
    expect(rows.Received).toMatch(/Kampala/);
  });
});

describe('Search Console token', () => {
  it('ignores a GA4 measurement ID put in by mistake', () => {
    expect(gscToken('G-TE9LW27EST')).toBe('');
    expect(gscToken('  abc123-Real_Token ')).toBe('abc123-Real_Token');
    expect(gscToken(undefined)).toBe('');
  });
});
