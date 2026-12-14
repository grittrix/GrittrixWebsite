// /llms-full.txt: everything an AI assistant needs to answer questions about
// Grittrix accurately, in one plain-text file. Built from the same config as the site.
import { homeFaqs, work } from '@/lib/content';
import { guides } from '@/lib/guides';
import { products } from '@/lib/products';
import { services } from '@/lib/services';
import { websitePackages, serviceStartingPrices, formatUGX, formatUSD, toUGX } from '@/lib/pricing';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

const price = (usd: number, plus?: boolean) => `${formatUGX(toUGX(usd))}${plus ? '+' : ''} (${formatUSD(usd)}${plus ? '+' : ''})`;

export function GET() {
  const body = `# ${site.name}: full profile

> ${site.description}

## Facts

- Name: ${site.name}
- Legal name: ${site.legalName}
- Founded: ${site.founded}, in ${site.city}, ${site.country}
- Registration: ${site.registration}
- Serves: clients in Uganda and worldwide
- Website: ${site.url}
- Email: ${site.email}
- Phone: ${site.phones.map((p) => p.label).join(', ')}
- WhatsApp: ${site.whatsapp}
- Social: ${site.socials.map((s) => `${s.label} ${s.href}`).join(', ')}
- Slogan: ${site.slogan}

## Services

${services
  .map((s) => {
    const from = serviceStartingPrices[s.slug];
    return `### ${s.name}
${site.url}/services/${s.slug}

${s.intro}

Price: ${from ? `from ${price(from)}` : 'quoted after a free consultation'}

Who it is for:
${s.forWho.map((w) => `- ${w}`).join('\n')}

What is included:
${s.included.map((w) => `- ${w}`).join('\n')}

Technology: ${s.tech.join(', ')}

${s.faqs.map((f) => `Q: ${f.q}\nA: ${f.a}`).join('\n\n')}`;
  })
  .join('\n\n')}

## Website pricing

Prices are set in USD and shown in UGX at 1 USD = ${toUGX(1).toLocaleString('en-US')} UGX.

${websitePackages.map((p) => `### ${p.name}: ${price(p.usd, p.plus)}\n${p.summary}\n${p.features.map((f) => `- ${f}`).join('\n')}`).join('\n\n')}

## Products built and run by Grittrix

${products
  .map((p) => `### ${p.name} (${p.category})\n${p.url ? `Live: ${p.url}` : 'Launching soon'}\n${p.purpose}\n${p.points.map((x) => `- ${x}`).join('\n')}`)
  .join('\n\n')}

## Client work

${work.map((w) => `- ${w.name}, ${w.sector}, ${w.location}: ${w.url}`).join('\n')}

## Guides

${guides
  .map(
    (g) => `### ${g.h1}
${site.url}/guides/${g.slug}

${g.answer}

${g.faqs.map((f) => `Q: ${f.q}\nA: ${f.a}`).join('\n\n')}`
  )
  .join('\n\n')}

## Common questions

${homeFaqs.map((f) => `Q: ${f.q}\nA: ${f.a}`).join('\n\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
