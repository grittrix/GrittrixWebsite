// One validation schema for every form, used in the browser and on the server.
import { z } from 'zod';

export const LEAD_TYPES = ['contact', 'consultation', 'demo', 'estimate', 'job'] as const;
export type LeadType = (typeof LEAD_TYPES)[number];

export const SERVICE_OPTIONS = [
  { value: 'website-development', label: 'Website' },
  { value: 'mobile-app-development', label: 'Mobile app' },
  { value: 'custom-software-development', label: 'Custom software' },
  { value: 'ai-solutions', label: 'AI or automation' },
  { value: 'digital-training', label: 'Digital training' },
  { value: 'not-sure', label: 'Not sure yet' },
] as const;

export const BUDGET_OPTIONS = [
  { value: 'under-1m', label: 'Under UGX 1M (about USD 260)' },
  { value: '1m-4m', label: 'UGX 1M to 4M (about USD 260 to 1,050)' },
  { value: '4m-10m', label: 'UGX 4M to 10M (about USD 1,050 to 2,630)' },
  { value: '10m-plus', label: 'Over UGX 10M (over USD 2,630)' },
  { value: 'not-sure', label: 'Not sure yet' },
] as const;

export const TIMELINE_OPTIONS = [
  { value: 'asap', label: 'As soon as possible' },
  { value: '1-month', label: 'Within a month' },
  { value: '1-3-months', label: 'In 1 to 3 months' },
  { value: 'flexible', label: 'Flexible' },
] as const;

const values = <T extends readonly { value: string }[]>(opts: T) =>
  opts.map((o) => o.value) as unknown as [T[number]['value'], ...T[number]['value'][]];

const trimmed = (min: number, max: number, msg: string) =>
  z.string().trim().min(min, msg).max(max, `Please keep this under ${max} characters.`);

const optional = (max: number) => z.string().trim().max(max, `Please keep this under ${max} characters.`).optional().default('');

const contactFields = {
  name: trimmed(2, 100, 'Please enter your name.'),
  email: z.string().trim().toLowerCase().email('Please enter a valid email address.').max(200),
  phone: optional(30).refine((v) => !v || /^[+\d][\d\s()-]{6,}$/.test(v), 'Please enter a valid phone number.'),
  company: optional(150),
};

import { UTM_KEYS } from './utm';

export { UTM_KEYS };

// Fields every submission carries: spam protection, plus where the lead came
// from (page it was sent on, first page of the visit, referrer and UTM tags),
// so cost per lead can be worked out per channel.
const guardFields = {
  website: z.string().optional().default(''), // honeypot: real people leave it empty
  turnstileToken: z.string().optional().default(''),
  sourcePage: optional(300),
  landingPage: optional(300),
  referrer: optional(500),
  utm: z.record(z.enum(UTM_KEYS), z.string().trim().max(150)).optional().default({}),
};

export const contactSchema = z.object({
  type: z.enum(['contact', 'consultation', 'demo']),
  ...contactFields,
  service: optional(60),
  message: trimmed(10, 5000, 'Please write at least a sentence (10 characters).'),
  ...guardFields,
});

export const estimateSchema = z.object({
  type: z.literal('estimate'),
  ...contactFields,
  services: z.array(z.enum(values(SERVICE_OPTIONS))).min(1, 'Choose at least one option.'),
  budget: z.enum(values(BUDGET_OPTIONS), { errorMap: () => ({ message: 'Choose a budget range.' }) }),
  timeline: z.enum(values(TIMELINE_OPTIONS), { errorMap: () => ({ message: 'Choose a timeline.' }) }),
  message: optional(5000),
  ...guardFields,
});

export const jobSchema = z.object({
  type: z.literal('job'),
  ...contactFields,
  jobId: trimmed(1, 80, 'Choose a role.'),
  portfolioUrl: optional(300).refine((v) => !v || /^https?:\/\/\S+\.\S+/.test(v), 'Please enter a full link starting with https://'),
  message: trimmed(20, 5000, 'Tell us a little about yourself (at least 20 characters).'),
  ...guardFields,
});

export const leadSchema = z.discriminatedUnion('type', [contactSchema, estimateSchema, jobSchema]);

export type LeadInput = z.input<typeof leadSchema>;
export type Lead = z.output<typeof leadSchema>;

// Per-step field lists for the estimator, so each step validates on its own.
export const ESTIMATE_STEPS = [
  { title: 'What do you need?', fields: ['services'] },
  { title: 'What is your budget?', fields: ['budget'] },
  { title: 'When do you need it?', fields: ['timeline'] },
  { title: 'How do we reach you?', fields: ['name', 'email', 'phone', 'company', 'message'] },
] as const;

export function fieldErrors(error: z.ZodError) {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? 'form');
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}

export function labelFor<T extends readonly { value: string; label: string }[]>(opts: T, value: string) {
  return opts.find((o) => o.value === value)?.label ?? value;
}
