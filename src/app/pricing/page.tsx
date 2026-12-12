import Link from 'next/link';
import { PriceTable } from '@/components/PriceTable';
import { CtaBand, FaqList, JsonLd, PageHero, SectionHeading } from '@/components/ui';
import { Reveal } from '@/components/motion';
import { services } from '@/lib/services';
import { serviceStartingPrices, USD_TO_UGX, formatUGX, formatUSD, toUGX } from '@/lib/pricing';
import { breadcrumbSchema, faqSchema, graph } from '@/lib/schema';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Website and Software Development Prices in Uganda | Grittrix',
  description:
    'Website packages from UGX 570,000 (USD 150). See Grittrix pricing for websites, custom software, mobile apps and AI in Kampala, Uganda, and what affects the price.',
  path: '/pricing',
});

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Pricing', path: '/pricing' },
];

const factors = [
  { t: 'Number of pages and screens', d: 'More pages, screens and user roles mean more design and build time.' },
  { t: 'Features and integrations', d: 'Payments, Mobile Money, logins, dashboards and connections to other systems each add work.' },
  { t: 'Content', d: 'Whether you supply text and photos, or need us to write and source them.' },
  { t: 'Timeline', d: 'A tighter deadline may need more people on the project at once.' },
  { t: 'Support after launch', d: 'How long you want us on hand for fixes, updates and questions.' },
];

const faqs = [
  {
    q: 'Are the prices in UGX or USD?',
    a: `We quote in both. USD is the base price and UGX is calculated at 1 USD = ${USD_TO_UGX.toLocaleString('en-US')} UGX.`,
  },
  {
    q: 'Why is custom software not priced on this page?',
    a: 'Every system is different. After a free consultation we send a written quote based on your actual requirements, so you never pay for guesswork.',
  },
  {
    q: 'Can I upgrade my website package later?',
    a: 'Yes. Websites are built so pages and features can be added later.',
  },
  {
    q: 'How do I get an exact price?',
    a: 'Use the project estimator. It takes about two minutes, and we reply with a quote.',
  },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbSchema(crumbs), faqSchema(faqs))} />
      <PageHero
        crumbs={crumbs}
        eyebrow="Pricing"
        title="Clear prices for websites. Honest quotes for everything else."
        lead="Website packages have fixed starting prices. Custom software, apps, AI and training are quoted after a free consultation, in writing."
      />

      <section className="section on-cream">
        <div className="container">
          <SectionHeading eyebrow="Website packages" title="Website development" className="mb-10" />
          <PriceTable />
        </div>
      </section>

      <section className="section bg-ink">
        <div className="container">
          <SectionHeading eyebrow="Other services" title="Quoted per project" lead="These depend on scope, so we price them after we understand what you need." />
          <ul className="mt-12 divide-y divide-cream/10 border-y border-cream/10">
            {services
              .filter((s) => s.slug !== 'website-development')
              .map((s) => {
                const from = serviceStartingPrices[s.slug];
                return (
                  <li key={s.slug} className="flex flex-col gap-3 py-6 md:flex-row md:items-center md:justify-between">
                    <div>
                      <Link href={`/services/${s.slug}`} className="text-xl font-bold hover:text-orange">
                        {s.name}
                      </Link>
                      <p className="mt-1 max-w-2xl text-sm text-muted-ink">{s.short}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-6">
                      <span className="font-mono text-sm text-cream/80">
                        {from ? `From ${formatUGX(toUGX(from))} (${formatUSD(from)})` : 'Custom quote'}
                      </span>
                      <Link href={`/estimate?service=${s.slug}`} className="link text-sm">
                        Get a quote →
                      </Link>
                    </div>
                  </li>
                );
              })}
          </ul>
        </div>
      </section>

      <section className="section on-cream">
        <div className="container grid gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="What affects the price" title="Five things move the number." />
            <ol className="mt-10 space-y-6">
              {factors.map((f, i) => (
                <Reveal as="li" key={f.t} delay={i * 0.05} className="flex gap-5">
                  <span className="font-mono text-sm text-orange-deep">0{i + 1}</span>
                  <div>
                    <h3 className="font-bold">{f.t}</h3>
                    <p className="mt-1 text-muted-cream">{f.d}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
          <div>
            <SectionHeading eyebrow="How billing works" title="Agreed in writing, before work starts." />
            <ul className="mt-10 space-y-5 text-lg leading-relaxed">
              <li className="flex gap-3">
                <span className="font-mono text-orange-deep" aria-hidden="true">✓</span>
                You get a written quote with the scope, price and timeline.
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-orange-deep" aria-hidden="true">✓</span>
                Payment terms and milestones are agreed in writing before any work begins.
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-orange-deep" aria-hidden="true">✓</span>
                Prices are shown in UGX and USD at 1 USD = {USD_TO_UGX.toLocaleString('en-US')} UGX.
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-orange-deep" aria-hidden="true">✓</span>
                Work outside the agreed scope is quoted separately, before it is done.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section bg-ink">
        <div className="container grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading eyebrow="FAQ" title="Pricing questions" />
          <FaqList faqs={faqs} />
        </div>
      </section>

      <CtaBand title="Get a price for your project" lead="Answer four quick questions and we will send you a quote." />
    </>
  );
}
