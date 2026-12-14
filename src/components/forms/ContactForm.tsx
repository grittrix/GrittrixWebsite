'use client';

import * as React from 'react';
import { useSearchParams } from 'next/navigation';
import { services } from '@/lib/services';
import { ErrorPanel, Field, Honeypot, SubmitButton, SuccessPanel, TextArea, Turnstile, useLeadSubmit } from './shared';

const TYPES = {
  contact: { label: 'General enquiry', button: 'Send message' },
  consultation: { label: 'Free consultation', button: 'Request consultation' },
  demo: { label: 'Product demo', button: 'Request demo' },
} as const;
type ContactType = keyof typeof TYPES;

export function ContactForm() {
  const params = useSearchParams();
  const initialType = (params.get('type') as ContactType) in TYPES ? (params.get('type') as ContactType) : 'contact';
  const initialService = services.some((s) => s.slug === params.get('service')) ? params.get('service')! : '';

  const [type, setType] = React.useState<ContactType>(initialType);
  const [service, setService] = React.useState(initialService);
  const [form, setForm] = React.useState({ name: '', email: '', phone: '', company: '', message: '' });
  const [website, setWebsite] = React.useState('');
  const [token, setToken] = React.useState('');
  const [resetKey, setResetKey] = React.useState(0);
  const { status, errors, message, submit, onStart } = useLeadSubmit(type);
  const onToken = React.useCallback((t: string) => setToken(t), []);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  if (status === 'success') {
    return (
      <SuccessPanel title={`Thanks, ${form.name.split(' ')[0]}. Your message is with us.`}>
        <p>We have sent a confirmation to {form.email}. We will reply to you there.</p>
      </SuccessPanel>
    );
  }

  return (
    <form
      noValidate
      onFocus={onStart}
      onChange={onStart}
      className="relative space-y-6"
      onSubmit={async (e) => {
        e.preventDefault();
        const ok = await submit({ type, service, ...form, website, turnstileToken: token });
        if (!ok) setResetKey((k) => k + 1);
      }}
    >
      <div>
        <label htmlFor="f-type" className="text-sm font-semibold">
          What can we help with?
        </label>
        <select id="f-type" name="type" className="field" value={type} onChange={(e) => setType(e.target.value as ContactType)}>
          {Object.entries(TYPES).map(([k, v]) => (
            <option key={k} value={k}>
              {v.label}
            </option>
          ))}
        </select>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field name="name" label="Your name" autoComplete="name" value={form.name} onChange={set('name')} error={errors.name} />
        <Field name="email" label="Email" type="email" autoComplete="email" value={form.email} onChange={set('email')} error={errors.email} />
        <Field name="phone" label="Phone or WhatsApp" type="tel" autoComplete="tel" optional value={form.phone} onChange={set('phone')} error={errors.phone} />
        <Field name="company" label="Company or organisation" autoComplete="organization" optional value={form.company} onChange={set('company')} error={errors.company} />
      </div>
      <div>
        <label htmlFor="f-service" className="text-sm font-semibold">
          Service <span className="font-normal text-muted-cream">(optional)</span>
        </label>
        <select id="f-service" name="service" className="field" value={service} onChange={(e) => setService(e.target.value)}>
          <option value="">Not sure yet</option>
          {services.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.name}
            </option>
          ))}
        </select>
      </div>
      <TextArea name="message" label="Your message" value={form.message} onChange={set('message')} error={errors.message} />
      <Honeypot value={website} onChange={setWebsite} />
      <Turnstile onToken={onToken} resetKey={resetKey} />
      {status === 'error' && <ErrorPanel message={message} />}
      <SubmitButton loading={status === 'loading'}>{TYPES[type].button}</SubmitButton>
    </form>
  );
}
