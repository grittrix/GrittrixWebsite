import { Suspense } from 'react';
import Link from 'next/link';
import { ContactForm } from '@/components/forms/ContactForm';
import { SocialIcons } from '@/components/SocialIcons';
import { JsonLd, PageHero, WhatsAppIcon } from '@/components/ui';
import { breadcrumbSchema, graph } from '@/lib/schema';
import { pageMeta } from '@/lib/seo';
import { site, whatsappLink } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Contact Grittrix: Software Company in Kampala, Uganda',
  description:
    'Contact Grittrix in Kampala, Uganda. Email hello@grittrix.com, call or WhatsApp +256 756693840, or send us a message about your website, app or software project.',
  path: '/contact',
});

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Contact', path: '/contact' },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbSchema(crumbs))} />
      <PageHero
        crumbs={crumbs}
        eyebrow="Contact"
        title="Talk to us."
        lead={`Send a message, book a free consultation or ask for a product demo.${site.responseTime ? ` We reply ${site.responseTime}.` : ''}`}
      />
      <section className="section on-cream">
        <div className="container grid gap-12 lg:grid-cols-[1.6fr_1fr]">
          <div className="rounded-2xl border border-ink/10 bg-white/60 p-6 sm:p-10">
            {/* Reserve the form's height so nothing shifts when it renders. */}
            <Suspense fallback={<div className="min-h-[884px] sm:min-h-[672px]" aria-hidden="true" />}>
              <ContactForm />
            </Suspense>
          </div>
          <aside className="space-y-4">
            <a
              href={whatsappLink('Hello Grittrix, ')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl bg-ink p-6 text-cream transition-colors hover:bg-ink-800"
            >
              <span className="grid h-12 w-12 place-items-center rounded-full bg-live text-ink">
                <WhatsAppIcon className="h-6 w-6" />
              </span>
              <span>
                <span className="block font-bold">WhatsApp</span>
                <span className="text-sm text-muted-ink">The fastest way to reach us</span>
              </span>
            </a>
            <dl className="card divide-y divide-ink/10 p-0">
              <div className="p-6">
                <dt className="eyebrow">Email</dt>
                <dd className="mt-2">
                  <a href={`mailto:${site.email}`} className="link text-lg">
                    {site.email}
                  </a>
                </dd>
              </div>
              <div className="p-6">
                <dt className="eyebrow">Phone</dt>
                {site.phones.map((p) => (
                  <dd key={p.href} className="mt-2">
                    <a href={p.href} className="link text-lg">
                      {p.label}
                    </a>
                  </dd>
                ))}
              </div>
              <div className="p-6">
                <dt className="eyebrow">Location</dt>
                <dd className="mt-2 text-lg">
                  {site.city}, {site.country}
                </dd>
              </div>
              <div className="p-6">
                <dt className="eyebrow">Follow us</dt>
                <dd className="mt-3">
                  <SocialIcons size="h-10 w-10" />
                </dd>
              </div>
            </dl>
            <p className="px-2 text-sm text-muted-cream">
              Want a price first? Try the{' '}
              <Link href="/estimate" className="link">
                project estimator
              </Link>
              .
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
