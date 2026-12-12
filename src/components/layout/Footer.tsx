import Link from 'next/link';
import { Logo } from '@/components/Logo';
import { site, whatsappLink } from '@/lib/site';
import { services } from '@/lib/services';
import { liveProducts } from '@/lib/products';

export function Footer() {
  return (
    <footer className="border-t border-cream/10 bg-ink text-cream">
      <div className="container grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-ink">
            Software company in {site.city}, {site.country}. We build websites, mobile apps, business systems and AI products.
          </p>
          <p className="mt-6 inline-flex items-center gap-2 font-mono text-xs text-live">
            <span className="h-2 w-2 animate-pulse-dot rounded-full bg-live" aria-hidden="true" />
            {liveProducts.length} products live
          </p>
        </div>

        <nav aria-label="Services">
          <h2 className="eyebrow">Services</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="text-cream/75 hover:text-orange">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company">
          <h2 className="eyebrow">Company</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              ['/products', 'Products'],
              ['/pricing', 'Pricing'],
              ['/estimate', 'Project estimator'],
              ['/about', 'About'],
              ['/careers', 'Careers'],
              ['/faq', 'FAQ'],
              ['/privacy', 'Privacy policy'],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="text-cream/75 hover:text-orange">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="eyebrow">Contact</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <a href={`mailto:${site.email}`} className="text-cream/75 hover:text-orange">
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.phoneHref} className="text-cream/75 hover:text-orange">
                {site.phone}
              </a>
            </li>
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="text-cream/75 hover:text-orange">
                WhatsApp us
              </a>
            </li>
            <li className="text-cream/75">
              {site.city}, {site.country}
            </li>
          </ul>
          <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm" aria-label="Social media">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-cream/75 hover:text-orange">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="container flex flex-col gap-2 py-6 text-xs text-muted-ink sm:flex-row sm:justify-between">
          <p>© 2026 {site.legalName}.</p>
          <p>{site.registration}</p>
        </div>
      </div>
    </footer>
  );
}
