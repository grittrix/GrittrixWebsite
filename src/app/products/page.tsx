import { ProductGrid } from '@/components/sections';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { products } from '@/lib/products';
import { breadcrumbSchema, graph, productSchema } from '@/lib/schema';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Our Products: StockDesk, Travel, Movies, Nestly | Grittrix',
  description:
    'Software products built and run by Grittrix in Kampala, Uganda: StockDesk inventory and POS, Grittrix Travel, Grittrix Abroad, Grittrix Movies and the Nestly student marketplace.',
  path: '/products',
});

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Products', path: '/products' },
];

export default function ProductsPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbSchema(crumbs), ...products.map(productSchema))} />
      <PageHero
        crumbs={crumbs}
        eyebrow="Products"
        title="Products we build and run ourselves."
        lead="Running our own products means we see first-hand what works for real users in Uganda, and we bring that into every client project."
      />
      <section className="bg-ink pb-24">
        <div className="container">
          <ProductGrid priorityFirst />
        </div>
      </section>
      <CtaBand title="Want a product like these?" lead="We build products for clients the same way we build our own." />
    </>
  );
}
