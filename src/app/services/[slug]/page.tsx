import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CtaBand, FaqList, JsonLd, PageHero } from '@/components/ui';
import { Magnetic, Reveal } from '@/components/motion';
import { getService, services } from '@/lib/services';
import { serviceStartingPrices, formatUGX, formatUSD, toUGX } from '@/lib/pricing';
import { breadcrumbSchema, faqSchema, graph, serviceSchema } from '@/lib/schema';
import { pageMeta } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const s = getService(params.slug);
  if (!s) return {};
  return pageMeta({ title: s.title, description: s.description, path: `/services/${s.slug}` });
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const s = getService(params.slug);
  if (!s) notFound();

  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: s.name, path: `/services/${s.slug}` },
  ];
  const from = serviceStartingPrices[s.slug];
  const others = services.filter((o) => o.slug !== s.slug);

  return (
    <>
      <JsonLd data={graph(serviceSchema(s), faqSchema(s.faqs), breadcrumbSchema(crumbs))} />
      <PageHero crumbs={crumbs} eyebrow={s.name} title={s.h1} lead={s.intro}>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Magnetic>
            <Link href={`/estimate?service=${s.slug}`} className="btn-primary w-full sm:w-auto">
              Get an estimate <span aria-hidden="true">→</span>
            </Link>
          </Magnetic>
          <p className="font-mono text-sm text-muted-ink sm:ml-4">
            {from ? `From ${formatUGX(toUGX(from))} (${formatUSD(from)})` : 'Quoted after a free consultation'}
          </p>
        </div>
      </PageHero>

      <section className="section on-cream">
        <div className="container grid gap-16 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Who it is for</p>
            <ul className="mt-6 space-y-4">
              {s.forWho.map((w) => (
                <li key={w} className="flex gap-3 text-lg leading-relaxed">
                  <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-orange-deep" aria-hidden="true" />
                  {w}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow">What is included</p>
            <ul className="mt-6 space-y-4">
              {s.included.map((w) => (
                <li key={w} className="flex gap-3 text-lg leading-relaxed">
                  <span className="font-mono text-orange-deep" aria-hidden="true">✓</span>
                  {w}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section bg-ink">
        <div className="container grid gap-12 lg:grid-cols-3">
          <Reveal>
            <p className="eyebrow">Tech we use</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {s.tech.map((t) => (
                <li key={t} className="rounded-lg border border-cream/15 px-3 py-1.5 font-mono text-sm text-cream/80">
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="eyebrow">Typical outcome</p>
            <p className="mt-6 text-xl leading-relaxed">{s.outcome}</p>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="eyebrow">See it in practice</p>
            {s.proof ? (
              <Link href={s.proof.href} className="link mt-6 inline-block text-lg">
                {s.proof.label} →
              </Link>
            ) : (
              <Link href={`/contact?type=consultation&service=${s.slug}`} className="link mt-6 inline-block text-lg">
                Book a free consultation →
              </Link>
            )}
          </Reveal>
        </div>
      </section>

      <section className="section on-cream">
        <div className="container grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <p className="eyebrow">FAQ</p>
            <h2 className="mt-4 text-h2">{s.name}: common questions</h2>
          </div>
          <FaqList faqs={s.faqs} />
        </div>
      </section>

      <section className="border-t border-cream/10 bg-ink py-16">
        <div className="container">
          <p className="eyebrow">Other services</p>
          <ul className="mt-6 flex flex-wrap gap-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/services/${o.slug}`} className="btn-ghost min-h-[44px] py-2 text-sm">
                  {o.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
