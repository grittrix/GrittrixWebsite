import { notFound } from 'next/navigation';
import { JobForm } from '@/components/forms/JobForm';
import { JsonLd, PageHero } from '@/components/ui';
import { jobs, jobsPosted, jobsValidThrough } from '@/lib/content';
import { breadcrumbSchema, graph } from '@/lib/schema';
import { pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return jobs.map((j) => ({ jobId: j.id }));
}

export function generateMetadata({ params }: { params: { jobId: string } }) {
  const job = jobs.find((j) => j.id === params.jobId);
  if (!job) return {};
  return pageMeta({
    title: `${job.title} Job in Uganda`,
    description: `Apply for ${job.title} (${job.type}, ${job.location}) at ${site.legalName}, a software company in Kampala, Uganda. ${job.summary}`,
    path: `/careers/apply/${job.id}`,
  });
}

export default function ApplyPage({ params }: { params: { jobId: string } }) {
  const job = jobs.find((j) => j.id === params.jobId);
  if (!job) notFound();

  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Careers', path: '/careers' },
    { name: job.title, path: `/careers/apply/${job.id}` },
  ];

  const posting = {
    '@type': 'JobPosting',
    title: job.title,
    description: `<p>${job.summary}</p><p>You will:</p><ul>${job.youWill.map((x) => `<li>${x}</li>`).join('')}</ul><p>We are looking for:</p><ul>${job.lookingFor.map((x) => `<li>${x}</li>`).join('')}</ul>`,
    employmentType: job.type === 'Contract' ? 'CONTRACTOR' : 'FULL_TIME',
    identifier: { '@type': 'PropertyValue', name: site.legalName, value: job.id },
    hiringOrganization: { '@type': 'Organization', '@id': `${site.url}/#organization`, name: site.legalName, sameAs: site.url, logo: `${site.url}/logo.png` },
    jobLocationType: 'TELECOMMUTE',
    applicantLocationRequirements: { '@type': 'Country', name: 'Uganda' },
    datePosted: jobsPosted,
    validThrough: jobsValidThrough,
    directApply: true,
    url: `${site.url}/careers/apply/${job.id}`,
  };

  return (
    <>
      <JsonLd data={graph(breadcrumbSchema(crumbs), posting)} />
      <PageHero crumbs={crumbs} eyebrow={`${job.team} · ${job.type} · ${job.location}`} title={job.title} lead={job.summary} />
      <section className="section on-cream">
        <div className="container grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-10">
            <div>
              <h2 className="eyebrow">You will</h2>
              <ul className="mt-4 space-y-3 text-lg">
                {job.youWill.map((x) => (
                  <li key={x} className="flex gap-3">
                    <span className="font-mono text-orange-deep" aria-hidden="true">→</span>
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="eyebrow">We are looking for</h2>
              <ul className="mt-4 space-y-3 text-lg">
                {job.lookingFor.map((x) => (
                  <li key={x} className="flex gap-3">
                    <span className="font-mono text-orange-deep" aria-hidden="true">✓</span>
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="rounded-2xl border border-ink/10 bg-white/60 p-6 sm:p-10">
            <h2 className="text-2xl font-bold">Apply for this role</h2>
            <div className="mt-8">
              <JobForm jobId={job.id} jobTitle={job.title} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
