import Link from 'next/link';
import type { Metadata } from 'next';
import { nav } from '@/lib/site';

export const metadata: Metadata = {
  title: { absolute: 'Page not found | Grittrix' },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-ink pb-20 pt-32">
      <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" aria-hidden="true" />
      <div className="container relative">
        <p className="font-mono text-sm text-orange">
          <span className="text-muted-ink">$</span> GET this-page <span className="text-cream/50">→</span> 404
        </p>
        <h1 className="mt-6 text-display">This page does not exist.</h1>
        <p className="lead mt-6 max-w-xl">It may have moved when we rebuilt the site. Try one of these instead.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/" className="btn-primary">
            Go home
          </Link>
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="btn-ghost">
              {n.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
