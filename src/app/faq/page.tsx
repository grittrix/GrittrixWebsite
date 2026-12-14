import Link from 'next/link';
import { CtaBand, FaqList, JsonLd, PageHero } from '@/components/ui';
import { homeFaqs } from '@/lib/content';
import { services } from '@/lib/services';
import { breadcrumbSchema, faqSchema, graph } from '@/lib/schema';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'FAQ: Websites, Apps and Software in Uganda | Grittrix',
  description:
    'Answers to common questions about working with Grittrix, a software company in Kampala, Uganda: services, pricing, timelines, support and our products.',
  path: '/faq',
});

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'FAQ', path: '/faq' },
];

export default function FaqPage() {
  const all = [...homeFaqs, ...services.flatMap((s) => s.faqs)];
  return (
    <>
      <JsonLd data={graph(breadcrumbSchema(crumbs), faqSchema(all))} />
      <PageHero crumbs={crumbs} eyebrow="FAQ" title="Frequently asked questions" />
      <section className="section on-cream">
        <div className="container max-w-4xl space-y-16">
          <div>
            <h2 className="text-2xl font-bold">Working with Grittrix</h2>
            <div className="mt-6">
              <FaqList faqs={homeFaqs} />
            </div>
          </div>
          {services.map((s) => (
            <div key={s.slug}>
              <h2 className="text-2xl font-bold">
                <Link href={`/services/${s.slug}`} className="hover:text-orange-deep">
                  {s.name}
                </Link>
              </h2>
              <div className="mt-6">
                <FaqList faqs={s.faqs} />
              </div>
            </div>
          ))}
        </div>
      </section>
      <CtaBand title="Still have a question?" lead="Message us on WhatsApp or email hello@grittrix.com and we will answer it." />
    </>
  );
}
