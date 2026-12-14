'use client';

import * as React from 'react';
import { useSearchParams } from 'next/navigation';
import {
  BUDGET_OPTIONS,
  ESTIMATE_STEPS,
  SERVICE_OPTIONS,
  TIMELINE_OPTIONS,
  estimateSchema,
  fieldErrors,
} from '@/lib/leads/schema';
import { Choices, ErrorPanel, Field, Honeypot, SubmitButton, SuccessPanel, TextArea, Turnstile, focusFirstError, useLeadSubmit } from './shared';
import { cn } from '@/lib/utils';

type ServiceValue = (typeof SERVICE_OPTIONS)[number]['value'];

export function Estimator() {
  const params = useSearchParams();
  const pre = params.get('service');
  const pkg = params.get('package');
  const initialServices = SERVICE_OPTIONS.some((o) => o.value === pre) ? [pre as ServiceValue] : [];

  const [step, setStep] = React.useState(0);
  const [data, setData] = React.useState({
    services: initialServices as ServiceValue[],
    budget: '',
    timeline: '',
    name: '',
    email: '',
    phone: '',
    company: '',
    message: pkg ? `Interested in the ${pkg.charAt(0).toUpperCase() + pkg.slice(1)} website package.` : '',
  });
  const [website, setWebsite] = React.useState('');
  const [token, setToken] = React.useState('');
  const [resetKey, setResetKey] = React.useState(0);
  const { status, errors, setErrors, message, submit, onStart } = useLeadSubmit('estimate');
  const onToken = React.useCallback((t: string) => setToken(t), []);
  const headingRef = React.useRef<HTMLHeadingElement>(null);
  const firstRender = React.useRef(true);

  // Move focus to the step heading when the step changes (not on first load).
  React.useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step]);

  const payload = () => ({ type: 'estimate' as const, ...data, website, turnstileToken: token });

  // Validate only the current step's fields before moving on.
  const next = () => {
    const fields = ESTIMATE_STEPS[step].fields as readonly string[];
    const res = estimateSchema.safeParse(payload());
    const errs = res.success ? {} : Object.fromEntries(Object.entries(fieldErrors(res.error)).filter(([k]) => fields.includes(k)));
    setErrors(errs);
    if (Object.keys(errs).length) {
      focusFirstError(errs);
      return;
    }
    setStep((s) => s + 1);
  };

  const set = (k: 'name' | 'email' | 'phone' | 'company' | 'message') => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setData((d) => ({ ...d, [k]: e.target.value }));

  if (status === 'success') {
    return (
      <SuccessPanel title={`Thanks, ${data.name.split(' ')[0]}. We have your project details.`}>
        <p>A confirmation is on its way to {data.email}. We will reply there with a quote or a few questions.</p>
      </SuccessPanel>
    );
  }

  const last = step === ESTIMATE_STEPS.length - 1;

  return (
    <form
      noValidate
      onFocus={onStart}
      onChange={onStart}
      className="relative"
      onSubmit={async (e) => {
        e.preventDefault();
        if (!last) return next();
        const ok = await submit(payload());
        if (!ok) setResetKey((k) => k + 1);
      }}
    >
      {/* Progress */}
      <ol className="mb-10 grid grid-cols-4 gap-2" aria-label="Progress">
        {ESTIMATE_STEPS.map((s, i) => (
          <li key={s.title} aria-current={i === step ? 'step' : undefined}>
            <span className={cn('block h-1.5 rounded-full transition-colors', i <= step ? 'bg-orange-deep' : 'bg-ink/15')} />
            <span className={cn('mt-2 hidden font-mono text-[11px] uppercase tracking-wider sm:block', i === step ? 'text-ink' : 'text-muted-cream')}>
              {['Need', 'Budget', 'Timeline', 'Contact'][i]}
            </span>
          </li>
        ))}
      </ol>

      <p className="font-mono text-xs text-muted-cream">
        Step {step + 1} of {ESTIMATE_STEPS.length}
      </p>
      <h2 ref={headingRef} tabIndex={-1} className="mt-2 text-2xl font-bold focus:outline-none md:text-3xl">
        {ESTIMATE_STEPS[step].title}
      </h2>

      <div className="mt-8">
        {step === 0 && (
          <Choices
            name="services"
            legend="What do you need? Choose all that apply."
            options={SERVICE_OPTIONS}
            value={data.services}
            multiple
            onChange={(v) => setData((d) => ({ ...d, services: v as ServiceValue[] }))}
            error={errors.services}
          />
        )}
        {step === 1 && (
          <Choices
            name="budget"
            legend="What is your budget?"
            options={BUDGET_OPTIONS}
            value={data.budget}
            onChange={(v) => setData((d) => ({ ...d, budget: v as string }))}
            error={errors.budget}
          />
        )}
        {step === 2 && (
          <Choices
            name="timeline"
            legend="When do you need it?"
            options={TIMELINE_OPTIONS}
            value={data.timeline}
            onChange={(v) => setData((d) => ({ ...d, timeline: v as string }))}
            error={errors.timeline}
          />
        )}
        {step === 3 && (
          <div className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <Field name="name" label="Your name" autoComplete="name" value={data.name} onChange={set('name')} error={errors.name} />
              <Field name="email" label="Email" type="email" autoComplete="email" value={data.email} onChange={set('email')} error={errors.email} />
              <Field name="phone" label="Phone or WhatsApp" type="tel" autoComplete="tel" optional value={data.phone} onChange={set('phone')} error={errors.phone} />
              <Field name="company" label="Company or organisation" autoComplete="organization" optional value={data.company} onChange={set('company')} error={errors.company} />
            </div>
            <TextArea name="message" label="Anything else we should know?" optional value={data.message} onChange={set('message')} error={errors.message} />
            <Honeypot value={website} onChange={setWebsite} />
            <Turnstile onToken={onToken} resetKey={resetKey} />
          </div>
        )}
      </div>

      {status === 'error' && (
        <div className="mt-6">
          <ErrorPanel message={message} />
        </div>
      )}

      <div className="mt-10 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        {step > 0 ? (
          <button type="button" className="btn-ghost" onClick={() => setStep((s) => s - 1)}>
            ← Back
          </button>
        ) : (
          <span />
        )}
        {last ? (
          <SubmitButton loading={status === 'loading'}>Send my project details</SubmitButton>
        ) : (
          <button type="submit" className="btn-primary">
            Continue →
          </button>
        )}
      </div>
    </form>
  );
}
