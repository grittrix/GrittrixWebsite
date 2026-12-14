import { WorkCard } from '@/components/sections';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { Reveal } from '@/components/motion';
import { work } from '@/lib/content';
import { breadcrumbSchema, graph } from '@/lib/schema';
import { pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Client Work: Websites for Clients in Uganda and Worldwide | Grittrix',
  description:
    'Live websites Grittrix has built from Kampala for clients in Uganda, Australia and Thailand, including PhinCart, InStitchu, Songserm, Sikyomu Doctors Hospital and Orchards of Hope.',
  path: '/work',
});

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Client work', path: '/work' },
];

export default function WorkPage() {
  const list = {
    '@type': 'ItemList',
    name: 'Client websites built by Grittrix',
    itemListElement: work.map((w, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: { '@type': 'WebSite', name: w.name, url: w.url, creator: { '@id': `${site.url}/#organization` } },
    })),
  };

  return (
    <>
      <JsonLd data={graph(breadcrumbSchema(crumbs), list)} />
      <PageHero
        crumbs={crumbs}
        eyebrow="Client work"
        title="Built in Kampala. Live around the world."
        lead="An online shop, a custom tailor, a ferry operator, a hospital, a foundation, a church and more, in Uganda, Australia and Thailand. Every project here is live today. Click through and use them."
      />
      <section className="section bg-ink">
        <div className="container">
          <ul className="grid gap-x-10 gap-y-20 md:grid-cols-2">
            {work.map((w, i) => (
              <Reveal as="li" key={w.slug} delay={(i % 2) * 0.08} className={i % 2 === 1 ? 'md:mt-24' : undefined}>
                <WorkCard w={w} priority={i < 2} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand title="Your organisation could be next." lead="Tell us what you need. We reply with a plan, a price and a timeline." />
    </>
  );
}
