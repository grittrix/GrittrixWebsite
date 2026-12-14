import Link from 'next/link';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { Reveal } from '@/components/motion';
import { guides } from '@/lib/guides';
import { breadcrumbSchema, graph } from '@/lib/schema';
import { pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Guides: Software, Websites and Apps in Uganda',
  description:
    'Straight answers from Grittrix, a software company in Kampala: how to choose a software company in Uganda, what a website costs, and Mobile Money in business software.',
  path: '/guides',
});

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Guides', path: '/guides' },
];

export default function GuidesPage() {
  return (
    <>
      <JsonLd
        data={graph(breadcrumbSchema(crumbs), {
          '@type': 'ItemList',
          itemListElement: guides.map((g, i) => ({ '@type': 'ListItem', position: i + 1, url: `${site.url}/guides/${g.slug}`, name: g.h1 })),
        })}
      />
      <PageHero
        crumbs={crumbs}
        eyebrow="Guides"
        title="Straight answers on software in Uganda."
        lead="What things cost, what to check before you hire anyone, and how to make software work with Mobile Money and WhatsApp."
      />
      <section className="section on-cream">
        <div className="container">
          <ul className="grid gap-6 md:grid-cols-3">
            {guides.map((g, i) => (
              <Reveal as="li" key={g.slug} delay={i * 0.06}>
                <Link
                  href={`/guides/${g.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-ink/10 bg-cream p-7 transition-colors hover:border-orange-deep"
                >
                  <h2 className="text-xl font-bold leading-snug group-hover:text-orange-deep">{g.h1}</h2>
                  <p className="mt-3 flex-1 leading-relaxed text-muted-cream">{g.description}</p>
                  <span className="mt-6 font-semibold text-orange-deep">Read the guide →</span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
