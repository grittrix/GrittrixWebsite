'use client';

import * as React from 'react';
import Link from 'next/link';
import { fieldErrors, leadSchema } from '@/lib/leads/schema';
import { whatsappLink } from '@/lib/site';
import { attribution, track } from '@/lib/analytics';
import { WhatsAppIcon } from '@/components/ui';
import { cn } from '@/lib/utils';

type Status = 'idle' | 'loading' | 'success' | 'error';

// Validates in the browser with the same schema as the server, then posts.
// Every submission carries where it came from (page, landing page, referrer,
// UTM tags), and the form reports form_start and form_submit to GA4.
export function useLeadSubmit(formType: string) {
  const [status, setStatus] = React.useState<Status>('idle');
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [message, setMessage] = React.useState('');
  const started = React.useRef(false);

  // Put on the <form> as onFocus and onChange: fires once, on first interaction.
  const onStart = React.useCallback(() => {
    if (started.current) return;
    started.current = true;
    track('form_start', { form_type: formType });
  }, [formType]);

  const submit = React.useCallback(async (input: Record<string, unknown>) => {
    const data = { ...input, ...attribution() };
    const check = leadSchema.safeParse(data);
    if (!check.success) {
      const errs = fieldErrors(check.error);
      setErrors(errs);
      setStatus('idle');
      focusFirstError(errs);
      return false;
    }
    setErrors({});
    setStatus('loading');
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fields?: Record<string, string> };
      if (res.ok && body.ok) {
        setStatus('success');
        const lead = check.data;
        track('form_submit', { form_type: lead.type });
        if (lead.type === 'estimate') {
          track('estimator_complete', { services: lead.services.join(','), budget: lead.budget, timeline: lead.timeline });
        }
        return true;
      }
      if (body.fields) {
        setErrors(body.fields);
        focusFirstError(body.fields);
      }
      setMessage(body.error || 'Something went wrong.');
      setStatus('error');
      return false;
    } catch {
      setMessage('We could not reach the server. Check your connection and try again.');
      setStatus('error');
      return false;
    }
  }, []);

  return { status, errors, setErrors, message, submit, onStart };
}

export function focusFirstError(errs: Record<string, string>) {
  const first = Object.keys(errs)[0];
  if (!first) return;
  requestAnimationFrame(() => {
    const el = document.querySelector<HTMLElement>(`[name="${first}"]`);
    el?.focus();
  });
}

// ---- Cloudflare Turnstile ---------------------------------------------------
declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, opts: Record<string, unknown>) => string;
      reset: (id?: string) => void;
      remove: (id: string) => void;
    };
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || '';
let scriptPromise: Promise<void> | null = null;

function loadTurnstile() {
  if (scriptPromise) return scriptPromise;
  scriptPromise = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error('Turnstile failed to load'));
    document.head.appendChild(s);
  });
  return scriptPromise;
}

export function Turnstile({ onToken, resetKey }: { onToken: (t: string) => void; resetKey?: number }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const idRef = React.useRef<string | null>(null);

  React.useEffect(() => {
    if (!SITE_KEY || !ref.current) return;
    let cancelled = false;
    loadTurnstile()
      .then(() => {
        if (cancelled || !ref.current || !window.turnstile) return;
        idRef.current = window.turnstile.render(ref.current, {
          sitekey: SITE_KEY,
          theme: 'light',
          size: 'flexible',
          callback: (t: string) => onToken(t),
          'expired-callback': () => onToken(''),
          'error-callback': () => onToken(''),
        });
      })
      .catch(() => onToken(''));
    return () => {
      cancelled = true;
      if (idRef.current && window.turnstile) window.turnstile.remove(idRef.current);
      idRef.current = null;
    };
  }, [onToken]);

  React.useEffect(() => {
    if (resetKey && idRef.current && window.turnstile) window.turnstile.reset(idRef.current);
  }, [resetKey]);

  if (!SITE_KEY) return null;
  return <div ref={ref} className="min-h-[65px]" />;
}

// ---- Fields -------------------------------------------------------------------
type FieldProps = {
  name: string;
  label: string;
  error?: string;
  hint?: string;
  optional?: boolean;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, 'name'>;

export function Field({ name, label, error, hint, optional, className, ...rest }: FieldProps) {
  const id = `f-${name}`;
  const describedBy = [hint && `${id}-hint`, error && `${id}-err`].filter(Boolean).join(' ') || undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="text-sm font-semibold">
        {label} {optional && <span className="font-normal text-muted-cream">(optional)</span>}
      </label>
      <input
        id={id}
        name={name}
        className="field"
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        required={!optional}
        {...rest}
      />
      {hint && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-muted-cream">
          {hint}
        </p>
      )}
      <FieldError id={`${id}-err`} error={error} />
    </div>
  );
}

export function TextArea({
  name,
  label,
  error,
  optional,
  ...rest
}: { name: string; label: string; error?: string; optional?: boolean } & Omit<
  React.TextareaHTMLAttributes<HTMLTextAreaElement>,
  'name'
>) {
  const id = `f-${name}`;
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold">
        {label} {optional && <span className="font-normal text-muted-cream">(optional)</span>}
      </label>
      <textarea
        id={id}
        name={name}
        rows={5}
        className="field resize-y"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-err` : undefined}
        required={!optional}
        {...rest}
      />
      <FieldError id={`${id}-err`} error={error} />
    </div>
  );
}

export function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={id} className="mt-1.5 text-sm font-medium text-red-800" role="alert">
      {error}
    </p>
  );
}

// Choice cards: radio (single) or checkbox (multiple), real inputs underneath.
export function Choices({
  name,
  legend,
  options,
  value,
  multiple,
  onChange,
  error,
}: {
  name: string;
  legend: string;
  options: readonly { value: string; label: string }[];
  value: string | string[];
  multiple?: boolean;
  onChange: (v: string | string[]) => void;
  error?: string;
}) {
  const selected = Array.isArray(value) ? value : value ? [value] : [];
  return (
    <fieldset aria-describedby={error ? `f-${name}-err` : undefined}>
      <legend className="sr-only">{legend}</legend>
      <div className="grid gap-3 sm:grid-cols-2">
        {options.map((o) => {
          const checked = selected.includes(o.value);
          return (
            <label
              key={o.value}
              className={cn(
                'flex min-h-[56px] cursor-pointer items-center gap-3 rounded-xl border bg-white px-4 py-3 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-orange-deep',
                checked ? 'border-ink ring-1 ring-ink' : 'border-ink/15 hover:border-ink/40'
              )}
            >
              <input
                type={multiple ? 'checkbox' : 'radio'}
                name={name}
                value={o.value}
                checked={checked}
                onChange={(e) => {
                  if (multiple) {
                    onChange(e.target.checked ? [...selected, o.value] : selected.filter((v) => v !== o.value));
                  } else {
                    onChange(o.value);
                  }
                }}
                className="h-4 w-4 accent-[#B93A06]"
              />
              <span className="font-medium">{o.label}</span>
            </label>
          );
        })}
      </div>
      <FieldError id={`f-${name}-err`} error={error} />
    </fieldset>
  );
}

// Hidden from people and screen readers; bots fill it in.
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden="true" className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden">
      <label>
        Leave this empty
        <input type="text" name="website" tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
      </label>
    </div>
  );
}

export function SubmitButton({ loading, children }: { loading: boolean; children: React.ReactNode }) {
  return (
    <button type="submit" className="btn-primary w-full disabled:cursor-wait disabled:opacity-70 sm:w-auto" disabled={loading} aria-busy={loading}>
      {loading && <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink border-t-transparent" aria-hidden="true" />}
      {loading ? 'Sending…' : children}
    </button>
  );
}

export function ErrorPanel({ message }: { message: string }) {
  return (
    <div role="alert" className="rounded-xl border border-red-800/30 bg-red-50 p-4 text-red-900">
      <p className="font-semibold">{message}</p>
      <a
        href={whatsappLink('Hello Grittrix, the form on your website did not work. I wanted to say: ')}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 inline-flex items-center gap-2 font-semibold underline underline-offset-4"
      >
        <WhatsAppIcon className="h-4 w-4" /> Send it on WhatsApp instead
      </a>
    </div>
  );
}

export function SuccessPanel({ title, children }: { title: string; children?: React.ReactNode }) {
  const ref = React.useRef<HTMLHeadingElement>(null);
  React.useEffect(() => ref.current?.focus(), []);
  return (
    <div className="rounded-2xl border border-live-deep/30 bg-white p-8" role="status">
      <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-live-deep">
        <span className="h-2 w-2 rounded-full bg-live-deep" aria-hidden="true" /> Sent
      </p>
      <h2 ref={ref} tabIndex={-1} className="mt-3 text-2xl font-bold focus:outline-none">
        {title}
      </h2>
      <div className="mt-3 text-muted-cream">{children}</div>
      <Link href="/" className="link mt-6 inline-block">
        Back to the home page
      </Link>
    </div>
  );
}
