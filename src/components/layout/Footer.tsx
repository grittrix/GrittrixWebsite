import Link from 'next/link';
import { Logo } from '@/components/Logo';
import { SocialIcons } from '@/components/SocialIcons';
import { site, whatsappLink } from '@/lib/site';
import { services } from '@/lib/services';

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
            Our products are live, with more on the way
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
              ['/work', 'Client work'],
              ['/pricing', 'Pricing'],
              ['/estimate', 'Project estimator'],
              ['/about', 'About'],
              ['/careers', 'Careers'],
              ['/guides', 'Guides'],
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
            {site.phones.map((p) => (
              <li key={p.href}>
                <a href={p.href} className="text-cream/75 hover:text-orange">
                  {p.label}
                </a>
              </li>
            ))}
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="text-cream/75 hover:text-orange">
                WhatsApp us
              </a>
            </li>
            <li className="text-cream/75">
              {site.city}, {site.country}
            </li>
          </ul>
          <SocialIcons className="mt-6" size="h-8 w-8" />
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="container flex flex-col gap-2 py-6 text-xs text-muted-ink sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName}, registered in Uganda (URSB).
          </p>
          <Link href="/privacy" className="hover:text-orange">
            Privacy policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
