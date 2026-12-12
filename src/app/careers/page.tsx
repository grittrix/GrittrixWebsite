import Link from 'next/link';
import { JsonLd, PageHero, SectionHeading } from '@/components/ui';
import { Reveal } from '@/components/motion';
import { jobs } from '@/lib/content';
import { breadcrumbSchema, graph } from '@/lib/schema';
import { pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Careers at Grittrix: Tech Jobs in Uganda',
  description: `Open roles at ${site.legalName}, a software company in Kampala, Uganda: software engineering, data science, UI/UX design, business development and industry advisors.`,
  path: '/careers',
});

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Careers', path: '/careers' },
];


export default function CareersPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbSchema(crumbs))} />
      <PageHero
        crumbs={crumbs}
        eyebrow="Careers"
        title="Build software people in Uganda use."
        lead={`${jobs.length} open roles. Work on client projects and on Grittrix's own live products.`}
      >
        <a href="#roles" className="btn-primary mt-10">
          See open roles ↓
        </a>
      </PageHero>

      <section id="roles" className="section on-cream scroll-mt-16">
        <div className="container">
          <SectionHeading eyebrow="Open roles" title="Where you could fit" />
          <ul className="mt-12 space-y-4">
            {jobs.map((j, i) => (
              <Reveal as="li" key={j.id} delay={i * 0.05}>
                <Link
                  href={`/careers/apply/${j.id}`}
                  className="group grid gap-4 rounded-2xl border border-ink/10 bg-white/60 p-6 transition-colors hover:border-ink md:grid-cols-[1fr_auto] md:items-center md:p-8"
                >
                  <div>
                    <div className="flex flex-wrap gap-2 font-mono text-[11px] uppercase tracking-wider">
                      <span className="rounded-full bg-ink px-2.5 py-1 text-cream">{j.team}</span>
                      <span className="rounded-full border border-ink/15 px-2.5 py-1">{j.location}</span>
                      <span className="rounded-full border border-ink/15 px-2.5 py-1">{j.type}</span>
                    </div>
                    <h3 className="mt-4 text-xl font-bold md:text-2xl">{j.title}</h3>
                    <p className="mt-2 max-w-2xl text-muted-cream">{j.summary}</p>
                  </div>
                  <span className="font-semibold text-orange-deep">
                    View and apply <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-ink py-16">
        <div className="container">
          <p className="text-lg text-muted-ink">
            Do not see your role? Email{' '}
            <a href={`mailto:${site.email}?subject=Open application`} className="link">
              {site.email}
            </a>{' '}
            with what you do and a link to your work.
          </p>
        </div>
      </section>
    </>
  );
}
