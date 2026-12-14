import Link from 'next/link';
import type { Faq } from '@/lib/services';
import { site, whatsappLink } from '@/lib/site';
import { Magnetic, Reveal } from '@/components/motion';
import { cn } from '@/lib/utils';

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output with "<" escaped cannot break out of the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}

export function LiveBadge({ label = 'Live' }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-live/40 bg-ink/80 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-live">
      <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-live" aria-hidden="true" />
      {label}
    </span>
  );
}

export function SoonBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-orange/40 bg-ink/80 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-orange">
      Launching soon
    </span>
  );
}

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="font-mono text-xs text-muted-ink">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((it, i) => (
          <li key={it.path} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {i === items.length - 1 ? (
              <span aria-current="page" className="text-cream/80">
                {it.name}
              </span>
            ) : (
              <Link href={it.path} className="hover:text-orange">
                {it.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  children,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  crumbs?: { name: string; path: string }[];
  children?: React.ReactNode;
}) {
  return (
    <section className="border-b border-cream/10 bg-ink pb-16 pt-32 md:pb-24 md:pt-40">
      <div className="container">
        {crumbs && <Breadcrumbs items={crumbs} />}
        <p className="eyebrow mt-6">{eyebrow}</p>
        <h1 className="mt-4 max-w-4xl text-display">{title}</h1>
        {lead && <p className="lead mt-6 max-w-2xl">{lead}</p>}
        {children}
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  className,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  className?: string;
}) {
  return (
    <Reveal className={cn('max-w-3xl', className)}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-4 text-h2">{title}</h2>
      {lead && <p className="lead mt-5">{lead}</p>}
    </Reveal>
  );
}

// Native details/summary: keyboard and screen-reader accessible without JS.
export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="hairline border-y">
      {faqs.map((f) => (
        <details key={f.q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg font-semibold [&::-webkit-details-marker]:hidden">
            <span>{f.q}</span>
            <span
              aria-hidden="true"
              className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full hairline border font-mono text-sm transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-3 max-w-3xl leading-relaxed opacity-80">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function CtaBand({
  title = 'Let’s digitalise your business.',
  lead = 'Tell us what you need. We reply with a plan, a price and a timeline.',
}: {
  title?: string;
  lead?: string;
}) {
  return (
    <section className="bg-orange text-ink">
      <div className="container grid gap-12 py-20 md:py-28 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <Reveal>
          <h2 className="max-w-3xl text-[clamp(2.5rem,6vw,5rem)] font-extrabold leading-[0.98] tracking-[-0.04em]">{title}</h2>
          <p className="mt-6 max-w-xl text-lg font-medium text-ink/80 md:text-xl">{lead}</p>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col gap-3">
          <Magnetic>
            <Link href="/estimate" className="btn w-full bg-ink text-cream hover:bg-ink-800">
              Start a project <span aria-hidden="true">→</span>
            </Link>
          </Magnetic>
          <a
            href={whatsappLink('Hello Grittrix, I would like to talk about a project.')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn w-full border-2 border-ink text-ink hover:bg-ink hover:text-cream"
          >
            <WhatsAppIcon /> Chat on WhatsApp
          </a>
          <p className="mt-2 text-center font-mono text-sm text-ink/80">
            or call{' '}
            {site.phones.map((p, i) => (
              <span key={p.href}>
                {i > 0 && ' · '}
                <a href={p.href} className="font-semibold underline-offset-4 hover:underline">
                  {p.label}
                </a>
              </span>
            ))}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function WhatsAppIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.56.93.95-3.47-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.42 9.43-9.42a9.37 9.37 0 0 1 9.42 9.43c0 5.2-4.23 9.42-9.43 9.42zm8.02-17.45A11.27 11.27 0 0 0 12.05.75C5.8.75.72 5.83.72 12.08c0 2 .52 3.95 1.51 5.66L.62 23.25l5.65-1.48a11.3 11.3 0 0 0 5.78 1.47h.01c6.25 0 11.33-5.08 11.33-11.33 0-3.03-1.18-5.87-3.32-8.01z" />
    </svg>
  );
}
