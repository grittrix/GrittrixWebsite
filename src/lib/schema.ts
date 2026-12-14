// JSON-LD builders. One Organization node, referenced by id everywhere else.
import { site } from './site';
import type { Faq, Service } from './services';
import type { Product } from './products';

const ORG_ID = `${site.url}/#organization`;

export function organizationSchema() {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    logo: `${site.url}/icon.svg`,
    email: site.email,
    telephone: site.phones.map((p) => p.e164),
    foundingLocation: `${site.city}, ${site.country}`,
    address: { '@type': 'PostalAddress', addressLocality: site.city, addressCountry: 'UG' },
    foundingDate: String(site.founded),
    founder: { '@type': 'Person', name: site.founder.name, jobTitle: site.founder.role, url: site.founder.linkedin },
    contactPoint: site.phones.map((p) => ({
      '@type': 'ContactPoint',
      telephone: p.e164,
      email: site.email,
      contactType: 'sales',
      areaServed: ['UG', 'Worldwide'],
      availableLanguage: ['English'],
    })),
    sameAs: site.socials.map((s) => s.href),
  };
}

export function websiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    url: site.url,
    name: site.name,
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
