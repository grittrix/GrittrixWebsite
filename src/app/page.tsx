import Link from 'next/link';
import { HeroPanel } from '@/components/home/HeroPanel';
import { BuiltForUganda, ProductGrid, ServicesGrid, Process, TechMarquee, WorkGrid } from '@/components/sections';
import { CtaBand, FaqList, JsonLd, SectionHeading } from '@/components/ui';
import { Magnetic } from '@/components/motion';
import { hostOf } from '@/components/BrowserFrame';
import { homeFaqs } from '@/lib/content';
import { products, liveProducts } from '@/lib/products';
import { faqSchema, graph, productSchema } from '@/lib/schema';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Software Development Company in Uganda | Grittrix',
  description:
    'Grittrix is a software company in Kampala, Uganda. We build websites, mobile apps, business systems and AI products, and run our own: StockDesk, Grittrix Travel, Grittrix Movies and Nestly.',
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={graph(faqSchema(homeFaqs), ...products.map(productSchema))} />

      {/* Hero */}
      <section className="bg-ink pb-16 pt-28 md:pb-24 md:pt-36">
        <div className="container grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div>
            <h1 className="text-[clamp(2.4rem,5.4vw,4.6rem)] font-extrabold leading-[1.02] tracking-[-0.04em]">
              Software company in Uganda building <span className="text-orange">websites, mobile apps and AI products.</span>
            </h1>
            <p className="lead mt-6 max-w-xl">
              We design, build and run software from Kampala, including our own live products, from shop tills to travel bookings.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Magnetic>
                <Link href="/estimate" className="btn-primary w-full sm:w-auto">
                  Start a project <span aria-hidden="true">→</span>
                </Link>
              </Magnetic>
              <Link href="/products" className="btn-ghost">
                See our products
              </Link>
            </div>
          </div>
          <HeroPanel />
        </div>

        {/* Live product addresses: real, clickable proof */}
        <div className="container mt-16 md:mt-20">
          <ul className="flex flex-wrap gap-x-8 gap-y-3 border-t border-cream/10 pt-6 font-mono text-sm" aria-label="Our live products">
            {liveProducts.map((p) => (
              <li key={p.slug}>
                <a href={p.url!} target="_blank" rel="noopener" className="inline-flex items-center gap-2 text-cream/70 hover:text-orange">
                  <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-live" aria-hidden="true" />
                  {hostOf(p.url)}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="section scroll-mt-16 border-t border-cream/10 bg-ink">
        <div className="container">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Our products"
              title="We build for clients, and we run our own."
              lead="Each of these is designed, built and operated by Grittrix."
            />
            <Link href="/products" className="link shrink-0">
              All products →
            </Link>
          </div>
          <div className="mt-12">
            <ProductGrid />
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section on-cream">
        <div className="container">
          <SectionHeading
            eyebrow="Services"
            title="What we build for you"
            lead="Five things, done properly, for businesses and organisations in Kampala, across Uganda and beyond."
          />
          <div className="mt-12">
            <ServicesGrid />
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section bg-ink">
        <div className="container">
          <SectionHeading
            eyebrow="How we work"
            title="A clear process, from first call to launch."
            lead="You always know what is being built, what it costs and when it ships."
          />
          <div className="mt-14">
            <Process />
          </div>
        </div>
        <TechMarquee className="mt-20 border-y border-cream/10" />
      </section>

      {/* Proof 1: built for Uganda */}
      <section className="section on-cream">
        <div className="container">
          <SectionHeading
            eyebrow="Built for Uganda"
            title="Digitalising Uganda, one business at a time."
            lead="Software here has to work with Mobile Money, WhatsApp and patchy networks. Ours already does, in products people use today."
          />
          <div className="mt-14">
            <BuiltForUganda />
          </div>
        </div>
      </section>

      {/* Proof 2: client work */}
      <section className="section bg-ink">
        <div className="container">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Client work"
              title="Built in Kampala. Live around the world."
              lead="A hospital in Kampala, a custom tailor in Australia, a ferry operator in Thailand, and more."
            />
            <Link href="/work" className="link shrink-0">
              See all client work →
            </Link>
          </div>
          <div className="mt-14">
            <WorkGrid limit={3} />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section on-cream">
        <div className="container grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading eyebrow="FAQ" title="Questions we get asked" />
          <FaqList faqs={homeFaqs} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
