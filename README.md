# grittrix.com

Website of Grittrix Technologies, a software company in Kampala, Uganda.
Next.js 14 (App Router), Tailwind CSS and Framer Motion, hosted on Firebase App Hosting.

## Run it locally

```bash
npm install
cp .env.example .env.local   # then fill in the keys
npm run dev                  # http://localhost:3000
npm test                     # lead pipeline tests
npm run build                # production build
```

Forms work locally without Turnstile keys. They still need Supabase and Resend keys to store and email leads.

## Where to change content

All facts live in `src/lib/`. Change them there and every page follows.

| File | What it holds |
|---|---|
| `site.ts` | Name, contact details, socials, response time, GA4 and Search Console IDs |
| `products.ts` | The five products, in display order |
| `services.ts` | The five services: copy, tech, FAQs, SEO titles |
| `pricing.ts` | Website packages in USD, the UGX rate, starting prices for other services |
| `content.ts` | Client work, team, job openings, home FAQs |

## Forms and leads

Every form (contact, consultation, demo, estimator, job application) posts to `/api/leads`.
The pipeline in `src/lib/leads/pipeline.ts` runs these checks in order:

1. Origin check (CSRF)
2. Rate limit: 5 per IP per 10 minutes
3. Validation (the same schema as in the browser)
4. Honeypot field
5. Cloudflare Turnstile

It then stores the lead in Supabase and emails `hello@grittrix.com` through Resend. The sender gets a confirmation email.

**One-time setup**

1. Supabase: run `supabase/migrations/20261213000000_leads.sql` in the SQL editor. Leads appear in the `leads` table.
2. Resend: verify the `grittrix.com` domain by adding the DNS records Resend gives you.
3. Cloudflare Turnstile: create a widget for `grittrix.com`.
4. Firebase App Hosting: create the secrets listed in `apphosting.yaml` with
   `firebase apphosting:secrets:set <name>`, and set `NEXT_PUBLIC_TURNSTILE_SITE_KEY`.

## Redirects

Every retired URL returns a 301. The full list is in `next.config.js`.

| Old | New |
|---|---|
| `/merch`, `/merch/*`, `/blog`, `/blog/*`, `/admin`, `/login` | `/` |
| `/industries`, `/industries/*` | `/services` |
| `/design-services`, `/hosting` | `/pricing` |
| `/products/CORE` and the other retired product pages | `/products` |
| Old `/services/*` slugs | The matching new service page |

## SEO

- Per-page titles, descriptions, canonicals and social images: `opengraph-image.tsx` in each route.
- JSON-LD types: Organization, WebSite, Service, FAQPage, SoftwareApplication, BreadcrumbList and JobPosting.
- `/sitemap.xml`, `/robots.txt` (AI crawlers allowed) and `/llms.txt`.
