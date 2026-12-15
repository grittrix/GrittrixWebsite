import Link from 'next/link';
import { HeroHeadline } from '@/components/home/HeroHeadline';
import { HeroShowcase } from '@/components/home/HeroShowcase';
import { BuiltForUganda, ProductGrid, ServicesGrid, Process, TechMarquee, WorkGrid } from '@/components/sections';
import { CtaBand, FaqList, JsonLd, SectionHeading } from '@/components/ui';
import { Magnetic } from '@/components/motion';
import { homeFaqs } from '@/lib/content';
import { products } from '@/lib/products';
import { faqSchema, graph, productSchema } from '@/lib/schema';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Software Development and Web Design Company in Uganda | Grittrix',
  description:
    'Grittrix is a software company in Kampala, Uganda. We build websites, mobile apps, business systems and AI products, and run our own: StockDesk, Grittrix Travel, Grittrix Movies and Nestly.',
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={graph(faqSchema(homeFaqs), ...products.map(productSchema))} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-ink pb-16 pt-28 md:pb-24 md:pt-36">
        <div className="container grid items-center gap-14 lg:grid-cols-[1.12fr_1fr] lg:gap-14">
          <div>
            <p className="eyebrow">We are Grittrix</p>
            <HeroHeadline className="mt-5" />
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Magnetic className="block sm:inline-block">
                <Link href="/estimate" className="btn-primary w-full sm:w-auto">
                  Start a project <span aria-hidden="true">→</span>
                </Link>
              </Magnetic>
              <Link href="/products" className="btn-ghost w-full sm:w-auto">
                See our products
              </Link>
            </div>
          </div>
          <HeroShowcase />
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
            lead="The same stack and process we use on StockDesk, Grittrix Travel and Nestly, applied to your project."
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
            title="Scope, price and date in writing before we start."
            lead="Then you see working software as it is built, not a big reveal at the end."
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
              lead="An online shop in Kampala, a custom tailor in Australia, a ferry operator in Thailand, and more."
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
          <div>
            <SectionHeading eyebrow="FAQ" title="Questions we get asked" />
            <ul className="mt-8 space-y-3">
              <li>
                <Link href="/guides/best-software-company-uganda" className="link">
                  How to choose a software company in Uganda →
                </Link>
              </li>
              <li>
                <Link href="/guides/website-cost-uganda" className="link">
                  How much a website costs in Uganda →
                </Link>
              </li>
            </ul>
          </div>
          <FaqList faqs={homeFaqs} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
