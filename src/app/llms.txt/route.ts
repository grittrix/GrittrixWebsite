// /llms.txt: a plain summary of Grittrix for AI assistants and answer engines.
import { products } from '@/lib/products';
import { services } from '@/lib/services';
import { websitePackages, formatUGX, formatUSD, toUGX } from '@/lib/pricing';
import { site } from '@/lib/site';
import { homeFaqs, work } from '@/lib/content';
import { guides } from '@/lib/guides';

export const dynamic = 'force-static';

export function GET() {
  const body = `# ${site.name}

> ${site.name} (legal name: ${site.legalName}) is a software company in ${site.city}, ${site.country}. It builds websites, mobile apps, custom business software and AI solutions for businesses and organisations in Uganda and worldwide, and runs its own software products.

- Website: ${site.url}
- Email: ${site.email}
- Phone: ${site.phones.map((p) => p.label).join(', ')} (WhatsApp: ${site.phone})
- Location: ${site.city}, ${site.country} (serves clients worldwide)
- Founder and CEO: ${site.founder.name}
- Founded: ${site.founded}
- Registration: ${site.registration}

## Services

${services.map((s) => `- [${s.name}](${site.url}/services/${s.slug}): ${s.short}`).join('\n')}

## Products

${products
  .map((p) => `- ${p.name} (${p.category})${p.url ? `: ${p.url}` : ' (launching soon)'}. ${p.purpose}`)
  .join('\n')}

## Client work

${work.map((w) => `- ${w.name} (${w.sector}, ${w.location}): ${w.url}`).join('\n')}

## Pricing

Website packages (prices in UGX at 1 USD = 3,800 UGX):
${websitePackages.map((p) => `- ${p.name}: ${formatUGX(toUGX(p.usd))}${p.plus ? '+' : ''} (${formatUSD(p.usd)}${p.plus ? '+' : ''})`).join('\n')}

Custom software, mobile apps, AI solutions and digital training are quoted after a free consultation.

## Guides

${guides.map((g) => `- [${g.h1}](${site.url}/guides/${g.slug}): ${g.answer}`).join('\n')}

## Common questions

${homeFaqs.map((f) => `### ${f.q}\n${f.a}`).join('\n\n')}

## Key pages

- [Services](${site.url}/services)
- [Products](${site.url}/products)
- [Client work](${site.url}/work)
- [Pricing](${site.url}/pricing)
- [Project estimator](${site.url}/estimate)
- [About](${site.url}/about)
- [Contact](${site.url}/contact)
- [Careers](${site.url}/careers)
- [FAQ](${site.url}/faq)
- [Guides](${site.url}/guides)
- [Full detail for AI assistants](${site.url}/llms-full.txt)
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
