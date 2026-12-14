import Image from 'next/image';
import Link from 'next/link';
import { CtaBand, JsonLd, PageHero, SectionHeading } from '@/components/ui';
import { Reveal } from '@/components/motion';
import { team } from '@/lib/content';
import { liveProducts } from '@/lib/products';
import { services } from '@/lib/services';
import { breadcrumbSchema, graph } from '@/lib/schema';
import { pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata = pageMeta({
  title: 'About Grittrix Technologies, Kampala, Uganda',
  description:
    'Grittrix Technologies is a software company in Kampala, Uganda, founded in 2025. We build websites, apps, business systems and AI products, and run our own.',
  path: '/about',
});

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbSchema(crumbs))} />
      <PageHero
        crumbs={crumbs}
        eyebrow="About Grittrix"
        title="A software company in Kampala that builds and runs real products."
        lead={`${site.legalName} was founded in ${site.founded}. We build software for businesses and organisations in Uganda and around the world, and we build and run products of our own, with more on the way.`}
      />

      <section className="section on-cream">
        <div className="container grid gap-16 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Our mission</p>
            <h2 className="mt-4 text-h2">Software that works on the phones, networks and payment methods people here actually use.</h2>
          </Reveal>
          <Reveal delay={0.1} className="space-y-5 text-lg leading-relaxed text-muted-cream">
            <p className="text-xl font-medium leading-relaxed text-ink">
              We’re a team of skilled engineers and creatives with a deep passion for building software that makes an impact. With a portfolio
              spanning diverse projects for both startups and established enterprises, we bring a wealth of experience, innovation, and
              adaptability to every solution we deliver.
            </p>
            <p>
              We believe in crafting seamless, effective digital experiences that are perfectly aligned with our clients’ visions and goals.
            </p>
            <p>
              We build for the conditions our users actually live with: everyday phones, mobile data, Mobile Money and WhatsApp. If it does not work
              there, it does not ship.
            </p>
            <p>
              We are direct about what things cost and how long they take. Scope, price and timeline are agreed in writing before work starts.
            </p>
            <p className="font-mono text-sm text-ink">{site.registration}</p>
          </Reveal>
        </div>
      </section>

      <section className="section bg-ink">
        <div className="container">
          <SectionHeading eyebrow="What we build" title="Services for clients, and products of our own." />
          <div className="mt-12 grid gap-10 lg:grid-cols-2">
            <ul className="divide-y divide-cream/10 border-y border-cream/10">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="flex items-center justify-between gap-4 py-4 text-lg font-semibold hover:text-orange">
                    {s.name} <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="divide-y divide-cream/10 border-y border-cream/10">
              {liveProducts.map((p) => (
                <li key={p.slug} className="flex items-center justify-between gap-4 py-4">
                  <span>
                    <span className="block text-lg font-semibold">{p.name}</span>
                    <span className="text-sm text-muted-ink">{p.category}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-live">
                    <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-live" aria-hidden="true" /> Live
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section on-cream">
        <div className="container">
          <SectionHeading eyebrow="Team" title="The people behind Grittrix" />
          <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {team.map((m, i) => (
              <Reveal as="li" key={m.name} delay={i * 0.06}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-ink/10">
                  <Image
                    src={m.image}
                    alt={`${m.name}, ${m.role}`}
                    fill
                    sizes="(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: m.focus }}
                  />
                </div>
                <h3 className="mt-4 text-lg font-bold">{m.name}</h3>
                <p className="font-mono text-xs uppercase tracking-wider text-orange-deep">{m.role}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-cream">{m.bio}</p>
                <a href={m.linkedin} target="_blank" rel="noopener noreferrer" className="link mt-2 inline-block text-sm">
                  LinkedIn <span className="sr-only">profile of {m.name}</span>
                </a>
              </Reveal>
            ))}
          </ul>
          <div className="mt-16 flex flex-col items-start justify-between gap-4 rounded-2xl bg-ink p-8 text-cream sm:flex-row sm:items-center">
            <div>
              <h3 className="text-2xl font-bold">Join us</h3>
              <p className="mt-1 text-muted-ink">We are hiring engineers, designers and more.</p>
            </div>
            <Link href="/careers" className="btn-primary">
              See open roles →
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
