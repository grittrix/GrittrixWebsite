'use client';

import * as React from 'react';
import { ErrorPanel, Field, Honeypot, SubmitButton, SuccessPanel, TextArea, Turnstile, useLeadSubmit } from './shared';

export function JobForm({ jobId, jobTitle }: { jobId: string; jobTitle: string }) {
  const [form, setForm] = React.useState({ name: '', email: '', phone: '', portfolioUrl: '', message: '' });
  const [website, setWebsite] = React.useState('');
  const [token, setToken] = React.useState('');
  const [resetKey, setResetKey] = React.useState(0);
  const { status, errors, message, submit, onStart } = useLeadSubmit('job');
  const onToken = React.useCallback((t: string) => setToken(t), []);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  if (status === 'success') {
    return (
      <SuccessPanel title="Application received.">
        <p>
          Thanks for applying for {jobTitle}. A confirmation is on its way to {form.email}. If your profile is a match, we will be in touch there.
        </p>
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
        const ok = await submit({ type: 'job', jobId, company: '', ...form, website, turnstileToken: token });
        if (!ok) setResetKey((k) => k + 1);
      }}
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <Field name="name" label="Full name" autoComplete="name" value={form.name} onChange={set('name')} error={errors.name} />
        <Field name="email" label="Email" type="email" autoComplete="email" value={form.email} onChange={set('email')} error={errors.email} />
        <Field name="phone" label="Phone or WhatsApp" type="tel" autoComplete="tel" optional value={form.phone} onChange={set('phone')} error={errors.phone} />
        <Field
          name="portfolioUrl"
          label="Link to your CV or portfolio"
          type="url"
          inputMode="url"
          optional
          placeholder="https://"
          hint="Google Drive, LinkedIn, GitHub, Behance or your own site."
          value={form.portfolioUrl}
          onChange={set('portfolioUrl')}
          error={errors.portfolioUrl}
        />
      </div>
      <TextArea name="message" label="Why you, and why this role?" value={form.message} onChange={set('message')} error={errors.message} />
      <Honeypot value={website} onChange={setWebsite} />
      <Turnstile onToken={onToken} resetKey={resetKey} />
      {status === 'error' && <ErrorPanel message={message} />}
      <SubmitButton loading={status === 'loading'}>Send application</SubmitButton>
    </form>
  );
}
