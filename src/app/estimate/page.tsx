import { Suspense } from 'react';
import { Estimator } from '@/components/forms/Estimator';
import { PageHero, WhatsAppIcon } from '@/components/ui';
import { pageMeta } from '@/lib/seo';
import { whatsappLink } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Project Estimator: Get a Quote in Uganda | Grittrix',
  description:
    'Tell Grittrix what you need, your budget and timeline in four quick steps, and get a quote for your website, app, software or AI project in Uganda.',
  path: '/estimate',
});

export default function EstimatePage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Project estimator', path: '/estimate' },
        ]}
        eyebrow="Project estimator"
        title="Tell us about your project."
        lead="Four quick steps: what you need, your budget, your timeline and how to reach you. We reply with a quote or a few questions."
      />
      <section className="section on-cream">
        <div className="container grid gap-12 lg:grid-cols-[1.6fr_1fr]">
          <div className="rounded-2xl border border-ink/10 bg-white/60 p-6 sm:p-10">
            {/* Reserve the form's height so nothing shifts when it renders. */}
            <Suspense fallback={<div className="min-h-[630px] sm:min-h-[443px]" aria-hidden="true" />}>
              <Estimator />
            </Suspense>
          </div>
          <aside className="space-y-6">
            <div className="card p-6">
              <h2 className="text-lg font-bold">Prefer to talk?</h2>
              <p className="mt-2 text-muted-cream">Message us on WhatsApp and we can go through it together.</p>
              <a
                href={whatsappLink('Hello Grittrix, I would like a quote for a project.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost mt-4"
              >
                <WhatsAppIcon /> WhatsApp us
              </a>
            </div>
            <div className="card p-6">
              <h2 className="text-lg font-bold">What happens next</h2>
              <ol className="mt-3 space-y-2 text-muted-cream">
                <li>1. We read your details.</li>
                <li>2. We reply with a quote, or questions if we need more.</li>
                <li>3. If it fits, we agree scope, price and timeline in writing.</li>
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
