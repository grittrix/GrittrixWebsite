// JSON-LD builders. One Organization node, referenced by id everywhere else.
import { site } from './site';
import { services, type Faq, type Service } from './services';
import type { Product } from './products';
import { websitePackages, formatUGX, toUGX } from './pricing';

const ORG_ID = `${site.url}/#organization`;

// The company, typed as an Organization and a ProfessionalService so it can be
// read both as a brand (logo, socials) and as a local business in Kampala.
export function organizationSchema() {
  const logo = {
    '@type': 'ImageObject',
    '@id': `${site.url}/#logo`,
    url: `${site.url}/logo.png`,
    contentUrl: `${site.url}/logo.png`,
    width: 512,
    height: 512,
    caption: site.name,
  };
  return {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': ORG_ID,
    name: site.name,
    legalName: site.legalName,
    alternateName: [site.legalName, `${site.name} Uganda`],
    description: site.description,
    slogan: site.slogan,
    url: site.url,
    logo,
    image: { '@id': `${site.url}/#logo` },
    email: site.email,
    telephone: site.phones[0].e164,
    priceRange: `From ${formatUGX(toUGX(websitePackages[0].usd))}`,
    foundingDate: String(site.founded),
    foundingLocation: { '@type': 'Place', name: `${site.city}, ${site.country}` },
    address: { '@type': 'PostalAddress', addressLocality: site.city, addressRegion: 'Central Region', addressCountry: 'UG' },
    areaServed: [{ '@type': 'Country', name: 'Uganda' }, { '@type': 'Place', name: 'Worldwide' }],
    founder: { '@type': 'Person', name: site.founder.name, jobTitle: site.founder.role, url: site.founder.linkedin },
    knowsAbout: site.knowsAbout,
    contactPoint: site.phones.map((p) => ({
      '@type': 'ContactPoint',
      telephone: p.e164,
      email: site.email,
      contactType: 'sales',
      areaServed: ['UG', 'Worldwide'],
      availableLanguage: ['English'],
    })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Software development services',
      itemListElement: services.map((sv) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: sv.name, url: `${site.url}/services/${sv.slug}` },
      })),
    },
    sameAs: site.socials.map((s) => s.href),
  };
}

export function websiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    url: site.url,
    name: site.name,
    alternateName: [site.legalName, 'grittrix.com'],
    description: site.description,
    publisher: { '@id': ORG_ID },
    inLanguage: 'en',
  };
}

export function serviceSchema(s: Service) {
  return {
    '@type': 'Service',
    name: s.name,
    serviceType: s.name,
    description: s.description,
    url: `${site.url}/services/${s.slug}`,
    provider: { '@id': ORG_ID },
    areaServed: [{ '@type': 'City', name: 'Kampala' }, { '@type': 'Country', name: 'Uganda' }, { '@type': 'Place', name: 'Worldwide' }],
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function productSchema(p: Product) {
  return {
    '@type': 'SoftwareApplication',
    name: p.name,
    description: p.purpose,
    applicationCategory: p.applicationCategory,
    operatingSystem: 'Web',
    ...(p.url ? { url: p.url } : {}),
    image: `${site.url}${p.image}`,
    publisher: { '@id': ORG_ID },
  };
}

export function articleSchema(a: { title: string; description: string; path: string; published: string; modified: string; image: string }) {
  return {
    '@type': 'Article',
    '@id': `${site.url}${a.path}#article`,
    headline: a.title,
    description: a.description,
    url: `${site.url}${a.path}`,
    mainEntityOfPage: `${site.url}${a.path}`,
    image: `${site.url}${a.image}`,
    datePublished: a.published,
    dateModified: a.modified,
    inLanguage: 'en',
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.path}`,
    })),
  };
}

export function graph(...nodes: object[]) {
  return { '@context': 'https://schema.org', '@graph': nodes };
}
