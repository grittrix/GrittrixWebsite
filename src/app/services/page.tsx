import { Process, ServicesGrid } from '@/components/sections';
import { CtaBand, JsonLd, PageHero, SectionHeading } from '@/components/ui';
import { services } from '@/lib/services';
import { breadcrumbSchema, graph, serviceSchema } from '@/lib/schema';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Software, Web, App and AI Services in Kampala, Uganda | Grittrix',
  description:
    'Custom software, website development, mobile apps, AI automation and digital training from Grittrix, a software company in Kampala, Uganda.',
  path: '/services',
});

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbSchema(crumbs), ...services.map(serviceSchema))} />
      <PageHero
        crumbs={crumbs}
        eyebrow="Services"
        title="Software services for businesses in Uganda."
        lead="We build websites, apps, business systems and AI automation from Kampala, for clients across Uganda and abroad."
      />
      <section className="section on-cream">
        <div className="container">
          <ServicesGrid />
        </div>
      </section>
      <section className="section bg-ink">
        <div className="container">
          <SectionHeading eyebrow="How we work" title="The same process for every project." />
          <div className="mt-14">
            <Process />
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
