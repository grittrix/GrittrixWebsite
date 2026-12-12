import Image from 'next/image';
import Link from 'next/link';
import { products, type Product } from '@/lib/products';
import { services } from '@/lib/services';
import { work } from '@/lib/content';
import { LiveBadge, SoonBadge } from '@/components/ui';
import { Reveal, Tilt } from '@/components/motion';
import { cn } from '@/lib/utils';

export function ProductCard({ p, priority = false, large = false }: { p: Product; priority?: boolean; large?: boolean }) {
  return (
    <Tilt className="h-full">
      <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-cream/10 bg-ink-900 transition-colors hover:border-orange/50">
        <div className="relative aspect-[16/10] overflow-hidden border-b border-cream/10 bg-ink-800">
          <Image
            src={p.image}
            alt={p.imageAlt}
            fill
            priority={priority}
            sizes={large ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'}
            className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <div className="absolute left-3 top-3">{p.url ? <LiveBadge /> : <SoonBadge />}</div>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-ink">{p.category}</p>
          <h3 className="mt-2 text-2xl font-bold tracking-tight">{p.name}</h3>
          <p className="mt-3 leading-relaxed text-cream/75">{p.purpose}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {p.points.map((pt) => (
              <li key={pt} className="rounded-full border border-cream/10 px-3 py-1 text-xs text-cream/70">
                {pt}
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-6">
            {p.url ? (
              <a
                href={p.url}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 font-semibold text-orange after:absolute after:inset-0 hover:underline"
              >
                Visit {p.name} <span aria-hidden="true">↗</span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ) : (
              <span className="font-mono text-sm text-muted-ink">Website coming soon</span>
            )}
          </div>
        </div>
      </article>
    </Tilt>
  );
}

// StockDesk and Travel get the big top row; the rest follow.
export function ProductGrid({ priorityFirst = false }: { priorityFirst?: boolean }) {
  const [a, b, ...rest] = products;
  return (
    <div className="grid gap-6">
      <div className="grid gap-6 lg:grid-cols-2">
        {[a, b].map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.08}>
            <ProductCard p={p} large priority={priorityFirst && i === 0} />
          </Reveal>
        ))}
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.08}>
            <ProductCard p={p} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export function ServicesGrid() {
  return (
    <ul className="grid gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 md:grid-cols-2 lg:grid-cols-3">
      {services.map((s, i) => (
        <Reveal as="li" key={s.slug} delay={i * 0.05} className="bg-cream">
          <Link
            href={`/services/${s.slug}`}
            className="group flex h-full flex-col p-7 transition-colors hover:bg-white/70 md:p-8"
          >
            <span className="font-mono text-xs text-orange-deep">0{i + 1}</span>
            <h3 className="mt-6 text-xl font-bold tracking-tight">{s.name}</h3>
            <p className="mt-3 leading-relaxed text-muted-cream">{s.short}</p>
            <span className="mt-auto pt-6 font-semibold text-orange-deep">
              Learn more <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>
            </span>
          </Link>
        </Reveal>
      ))}
      <Reveal as="li" delay={0.3} className="bg-ink text-cream">
        <Link href="/estimate" className="group flex h-full flex-col p-7 md:p-8">
          <span className="font-mono text-xs text-orange">Not sure?</span>
          <h3 className="mt-6 text-xl font-bold tracking-tight">Tell us the problem. We will suggest the build.</h3>
          <span className="mt-auto pt-6 font-semibold text-orange">
            Use the project estimator <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>
          </span>
        </Link>
      </Reveal>
    </ul>
  );
}

const STEPS = [
  { n: '01', t: 'Discover', d: 'We talk through what you need, who will use it and what success looks like. You get a written scope, price and timeline.' },
  { n: '02', t: 'Design', d: 'We design the screens and you click through them before any code is written. Changes here are cheap.' },
  { n: '03', t: 'Build', d: 'We build in short cycles and show you working software as we go, on a link you can open on your phone.' },
  { n: '04', t: 'Launch', d: 'We deploy, connect your domain, payments and analytics, and train your team.' },
  { n: '05', t: 'Support', d: 'We stay on after launch to fix issues, answer questions and keep things running.' },
];

export function Process() {
  return (
    <div className="relative">
      <div className="absolute left-[11px] top-3 h-[calc(100%-1.5rem)] w-px bg-cream/15 md:left-0 md:top-[11px] md:h-px md:w-full" aria-hidden="true" />
      <ol className="relative grid gap-10 md:grid-cols-5 md:gap-6">
      {STEPS.map((s, i) => (
        <Reveal as="li" key={s.n} delay={i * 0.08} className="relative pl-10 md:pl-0 md:pt-10">
          <span className="absolute left-0 top-0 grid h-6 w-6 place-items-center rounded-full border border-orange bg-ink" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-orange" />
          </span>
          <p className="font-mono text-xs text-orange">{s.n}</p>
          <h3 className="mt-2 text-xl font-bold">{s.t}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-ink">{s.d}</p>
        </Reveal>
      ))}
      </ol>
    </div>
  );
}

const TECH = ['Next.js', 'React', 'TypeScript', 'Node.js', 'Python', 'React Native', 'PostgreSQL', 'Supabase', 'Firebase', 'Tailwind CSS', 'WordPress', 'OpenAI', 'Claude', 'WhatsApp API', 'Mobile Money'];

export function TechMarquee({ className }: { className?: string }) {
  const row = [...TECH, ...TECH];
  return (
    <div className={cn('relative overflow-hidden py-6 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]', className)}>
      <p className="sr-only">Technologies we use: {TECH.join(', ')}.</p>
      <ul className="flex w-max animate-marquee gap-10 motion-reduce:animate-none" aria-hidden="true">
        {row.map((t, i) => (
          <li key={i} className="flex items-center gap-10 whitespace-nowrap font-mono text-sm text-cream/60">
            {t}
            <span className="text-orange">/</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function WorkGrid() {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {work.map((w, i) => (
        <Reveal as="li" key={w.name} delay={(i % 4) * 0.06}>
          <a href={w.url} target="_blank" rel="noopener" className="group block">
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-ink/10 bg-white">
              <Image
                src={w.image}
                alt={`${w.name} website`}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </div>
            <p className="mt-3 font-semibold group-hover:text-orange-deep">
              {w.name} <span aria-hidden="true">↗</span>
              <span className="sr-only">(opens in a new tab)</span>
            </p>
            <p className="font-mono text-xs uppercase tracking-wider text-muted-cream">{w.type}</p>
          </a>
        </Reveal>
      ))}
    </ul>
  );
}
