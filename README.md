# grittrix.com

Website of Grittrix Technologies, a software company in Kampala, Uganda.
Next.js 14 (App Router), TypeScript, Tailwind CSS and Framer Motion, hosted on Vercel.
Leads go to Supabase and are emailed through Resend (sent from hello@circle.grittrix.com, the domain verified in Resend). Forms are protected by a honeypot, a rate limit and an origin check, plus Cloudflare Turnstile once its keys are added.

- [Run it locally](#run-it-locally)
- [Update content without code](#update-content-without-code)
- [Deploy](#deploy)
- [Forms and leads](#forms-and-leads)
- [Analytics and cost per lead](#analytics-and-cost-per-lead)
- [Keys: set up and rotate](#keys-set-up-and-rotate)
- [Monitoring and uptime alerts](#monitoring-and-uptime-alerts)
- [Monthly running cost](#monthly-running-cost)
- [Redirects](#redirects)
- [SEO and AI visibility](#seo-and-ai-visibility)
- [Launch checklist](#launch-checklist)

## Run it locally

```bash
npm install
cp .env.example .env.local   # fill in the keys you have
npm run dev                  # http://localhost:3000
npm test                     # lead pipeline tests
npm run build && npm start   # production build on http://localhost:3000
npm run check:links          # with the production build running: every link and redirect
```

Without keys the site runs normally. Forms validate, and Turnstile is skipped until its keys are set, but leads are only saved and emailed once the Supabase and Resend keys are set.

## Update content without code

Every fact on the site lives in one of these files in `src/lib/`. Change it there and every page, the sitemap, the structured data and `/llms.txt` follow.

| To change | Edit | Notes |
|---|---|---|
| Email, phones, WhatsApp, socials, founding year, response-time promise | `site.ts` | `responseTime` is used in the auto-reply email. Leave it `null` until you have agreed one. |
| Products (order, text, links, screenshots, Live or launching) | `products.ts` | A product with `url: null` shows as launching soon. |
| Services (copy, who it is for, stack, FAQs, page titles) | `services.ts` | Each service has its own page at `/services/<slug>`. |
| Prices and the UGX rate | `pricing.ts` | Prices are in USD; UGX is worked out from `USD_TO_UGX`. `null` shows "Quoted after consultation". |
| Client work, team, open jobs, home FAQs | `content.ts` | |

**Editing on GitHub, no tools needed:** open the file on github.com, press the pencil icon, change the text between the quotes, and commit. The site redeploys by itself (see Deploy). Keep the quotes and commas exactly as they are.

**Screenshots:** product and client screenshots are 1440×900 WebP files in `public/products/` and `public/work/`. Phone screenshots for the home hero are 780×1688 WebP files in `public/products/mobile/`. Use the same sizes so nothing is cropped.

## Deploy

The site runs on Vercel, which builds and deploys from GitHub (`grittrix/GrittrixWebsite`, branch `main`).

- **First-time setup:** vercel.com → Add New → Project → import `grittrix/GrittrixWebsite`. Vercel detects Next.js; keep the default build settings. Add the environment variables below **before** the first deploy, then Deploy.
- **Domain:** Project → Settings → Domains → add `grittrix.com` and `www.grittrix.com`, and set `grittrix.com` as primary (www redirects to it). Update the DNS records at your domain registrar as Vercel shows.
- **Normal deploy:** push or merge to `main`. Each push builds and goes live in about 2 minutes. Every other branch and pull request gets its own preview link, where forms also work.
- **Roll back:** Project → Deployments → pick an earlier deployment → ⋯ → Promote to Production (instant).
- **After a deploy:** open `https://grittrix.com/api/health` (should be `"ok": true`) and run `npm run indexnow`.

## Forms and leads

Every form (contact, consultation, demo, project estimator, job application) posts to `/api/leads`. The pipeline in `src/lib/leads/pipeline.ts` runs, in order:

1. Origin check (blocks cross-site posts)
2. Rate limit: 5 per connection per 10 minutes
3. Validation, with the same rules as the browser
4. Honeypot field
5. Cloudflare Turnstile
6. Save to Supabase and email the team (if one fails, the other still captures the lead)
7. Auto-reply to the sender

**What each lead records** (Supabase table `leads`): timestamp, type, name, email, phone, company, message, service interest, form details (budget, timeline, role…), the page it was sent from, the first page of the visit, the referring site, UTM tags, a hashed IP and a status (`new`, `contacted`, `won`, `lost`, `spam`). Update the status in the Supabase table editor as you work each lead.

**Database setup:** paste `supabase/setup.sql` into the Supabase SQL editor and run it (already done for the current project). It combines the files in `supabase/migrations/`. Row Level Security is on with no public policies, so only the server can read or write leads.

## Analytics and cost per lead

GA4 is loaded on every page (`NEXT_PUBLIC_GA_ID`). These events are sent:

| Event | When | Parameters |
|---|---|---|
| `form_start` | First interaction with any form | `form_type` |
| `form_submit` | A form was sent successfully | `form_type` |
| `estimator_complete` | The project estimator was sent | `services`, `budget`, `timeline` |
| `whatsapp_click` | Any WhatsApp link | `link_location` |
| `product_click` | Any link out to StockDesk, Travel, Movies or Nestly | `product`, `link_location` |
| `phone_click`, `email_click` | Phone and email links | `link_location` |

In GA4 → Admin → Events, mark `form_submit`, `estimator_complete` and `whatsapp_click` as key events.

**UTM tags:** tag every paid or social link, for example
`https://grittrix.com/?utm_source=facebook&utm_medium=paid&utm_campaign=dec-launch`.
The tags are kept for 90 days in the visitor's browser and saved with their lead, even if they enquire days later.

**Cost per lead:** in Supabase run `select * from leads_by_channel;` to get leads per month per channel and campaign, then divide each channel's ad spend by its leads.

## Keys: set up and rotate

All keys go in Vercel → Project → Settings → Environment Variables. Tick **Production**, **Preview** and **Development** for each. Locally they live in `.env.local`, which git never uploads.

| Variable | Where to get it | Required |
|---|---|---|
| `SUPABASE_URL` | Supabase → Project settings → API → Project URL | Yes |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase → Project settings → API keys → secret key (`sb_secret_…`). Mark it **Sensitive** in Vercel | Yes |
| `RESEND_API_KEY` | resend.com → API keys. Mark it **Sensitive** | Yes |
| `EMAIL_FROM` | `Grittrix <hello@circle.grittrix.com>` (circle.grittrix.com is the domain verified in Resend) | Yes |
| `LEADS_TO` | `hello@grittrix.com` | Yes |
| `IP_HASH_SALT` | Any long random string. Mark it **Sensitive** | Yes |
| `NEXT_PUBLIC_GA_ID` | GA4 → Admin → Data streams (`G-TE9LW27EST`) | Yes |
| `TURNSTILE_SECRET_KEY`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare → Turnstile → add widget for grittrix.com | Optional: forms work without it; set both to turn the bot check on |
| `NEXT_PUBLIC_GSC_VERIFICATION` | Search Console → Settings → Ownership verification → HTML tag: the `content` value only | When you verify Search Console |

After adding or changing a variable, redeploy (Deployments → latest → ⋯ → Redeploy) so the site picks it up. `NEXT_PUBLIC_…` values are built into the pages, so they always need a redeploy.

**To rotate a key** (do it at once if a key leaks, otherwise once a year):

1. Create the new key in the provider (Supabase: create a new secret key; Resend: create a new key; Cloudflare: rotate the Turnstile secret).
2. Replace the value in Vercel → Settings → Environment Variables, and in your `.env.local`.
3. Redeploy and check `https://grittrix.com/api/health` returns `"ok": true`.
4. Send a test enquiry from the contact page.
5. Delete or revoke the old key in the provider.

Never commit keys. `.env*` files are ignored by git except `.env.example`, which must only hold blanks.

## Monitoring and uptime alerts

- **`/api/health`** connects to the leads table and answers `200 {"ok": true}` when leads will be saved and emailed, or `503` naming what is wrong (`missing keys`, `table missing`, `unreachable`). It never shows key values.
- **Uptime alerts (free):** in UptimeRobot or Better Stack, add two monitors with 5-minute checks and email or SMS alerts:
  1. `https://grittrix.com/` (HTTP 200)
  2. `https://grittrix.com/api/health` (keyword `"ok":true`)
- **Lead failures:** the server logs `[leads] lead store failed`, `[leads] team notification failed` and `[leads] confirmation email failed`. Find them in Vercel → Project → Logs (search `[leads]`). Every lead is still emailed if saving fails, and still saved if email fails.
- **Search:** check Search Console → Pages and Core Web Vitals once a month.

## Monthly running cost

Free tiers cover a company website at this traffic. Check each provider's pricing page before launch, as limits change.

| Service | Plan | Cost |
|---|---|---|
| Vercel | Pro, USD 20 a month per member. The free Hobby plan is for personal, non-commercial sites only, so a company site needs Pro | USD 20 |
| Supabase | Free (500 MB database), shared with Grittrix Circle. Free projects pause after a week with no activity; Pro is USD 25 | USD 0 |
| Resend | Free: 3,000 emails a month, 100 a day | USD 0 |
| Cloudflare Turnstile | Free | USD 0 |
| Google Analytics 4, Search Console | Free | USD 0 |
| UptimeRobot | Free plan | USD 0 |
| Domain grittrix.com | Yearly renewal | about USD 1 a month |
| **Total** | | **about USD 21 a month** |

In Vercel → Settings → Billing, set a spend limit so a traffic spike never surprises you.

## Redirects

Every retired URL returns a 301 to its closest new page, so no old link or search result breaks. The list is in `next.config.js`; `npm run check:links` tests every entry.

| Old | New |
|---|---|
| `/merch`, `/merch/*`, `/blog`, `/blog/*`, `/admin`, `/login` | `/` |
| `/industries`, `/industries/*` | `/services` |
| `/design-services`, `/hosting` | `/pricing` |
| `/products/CORE` and the other retired product pages | `/products` |
| Old `/services/*` slugs | The matching new service page |
| `www.grittrix.com/*` | `grittrix.com/*` |

## SEO, AEO and GEO: ranking in Google and in AI answers

The site does the on-page work. Ranking first for searches like "best software company in Uganda" also depends on off-site signals only the company can build, listed below in order of impact. No site can guarantee the top spot. These steps give Grittrix the strongest possible case.

### Built into the site

- **Every page**: its own title (`… | Grittrix`), description, one H1, canonical URL and a branded social image with the logo, centred so WhatsApp's square crop still shows it.
- **Structured data (JSON-LD)**: Organization + ProfessionalService (PNG logo, legal name, alternate names, founding year, address, services catalogue, topics in `knowsAbout`, every social profile in `sameAs`), WebSite, Service, FAQPage, SoftwareApplication per product, Article per guide, BreadcrumbList, ItemList and JobPosting.
- **Answer-first content** (AEO): `/guides` answers what people search and ask AI assistants: choosing a software company in Uganda, what a website costs, Mobile Money and WhatsApp. Each guide opens with a short answer, then sections, a table and FAQs. Add guides in `src/lib/guides.ts`. Use only real facts.
- **Brand questions** on the home page and `/faq`: what Grittrix is, where it is based, when it was founded, whether it works abroad. These are the answers Google and AI assistants show for "Grittrix" searches.
- **For AI engines** (GEO): `/llms.txt` (summary) and `/llms-full.txt` (every service, price, product, client and FAQ). `robots.txt` welcomes GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended and Applebot.
- **Link previews**: `/logo.png` (512 px, used by Google for the logo in results), `favicon.ico`, `apple-icon.png`, `manifest.webmanifest` and app icons.
- **IndexNow**: after each deploy run `npm run indexnow`. It tells Bing (which feeds ChatGPT search and Copilot) and Yandex to recrawl every page now. The key file is in `public/`.
- `/sitemap.xml` lists every page. When you change content, update the `lastModified` date in `src/app/sitemap.ts`.

### Do this once, after launch (highest impact first)

1. **Google Business Profile** (business.google.com). This is the single biggest factor for "software company in Kampala/Uganda" and the map results. Use exactly the same name, phone and website as the site. Category: "Software company". Add the office address, opening hours, logo, photos of the team and office, and services. Post an update every week or two.
2. **Google Search Console**: verify (set `NEXT_PUBLIC_GSC_VERIFICATION`), submit `https://grittrix.com/sitemap.xml`, then use URL Inspection → "Request indexing" on the home page, `/about` and each guide.
3. **Bing Webmaster Tools** (bing.com/webmasters): import from Search Console and submit the sitemap. Bing powers ChatGPT search and Copilot answers.
4. **Reviews**: ask every happy client (PhinCart, InStitchu, Songserm, Sikyomu and others) for a Google review that mentions what you built. Reviews drive local ranking and are what AI assistants quote when asked who is "best".
5. **"Website by Grittrix" links**: ask each client to add a small footer credit linking to `https://grittrix.com` on the sites you built, and link `grittrix.com` from every Grittrix product (StockDesk, Travel, Movies, Nestly). These are the strongest backlinks you can get.
6. **Same details everywhere**: LinkedIn company page, Facebook, Instagram, X, YouTube and TikTok should all use the same name, description, phone and `https://grittrix.com` link. Consistency is how Google and AI models confirm the company is real.
7. **Directories and listings**: Clutch, GoodFirms, DesignRush, Bing Places, Apple Business Connect, and Ugandan directories (Yellow Pages Uganda, Uganda business directories). Use the same details each time.
8. **Wikidata**: create an item for Grittrix Technologies (instance of: business; country: Uganda; inception: 2025; official website; social IDs). AI models and Google's Knowledge Graph use it.
9. **Press and community**: a launch story in Ugandan tech press (for example Techjaja, Techpoint Africa, Daily Monitor tech), talks at Kampala tech events, and open-source work on GitHub. Each mention with a link builds authority.
10. **Keep publishing**: one new guide a month answering a real client question (for example the cost of a mobile app or a school management system in Uganda), using real prices and projects. Run `npm run indexnow` after each one.

### Check progress monthly

- Search Console → Performance: clicks and positions for "software company Uganda", "website design Uganda", "Grittrix".
- Ask ChatGPT, Perplexity, Gemini and Copilot "best software company in Uganda" and "what is Grittrix". Note whether Grittrix appears and what they say. If anything is wrong, fix the facts on the site and in `/llms-full.txt`.
- Test link previews: paste a page link into WhatsApp, or use the LinkedIn Post Inspector and the Facebook Sharing Debugger, which also refresh a cached preview.
- Rich results: https://search.google.com/test/rich-results on the home page, a service page and a guide.

## Launch checklist

- [ ] Supabase project created and both migrations run
- [ ] Vercel environment variables set (see Keys), domain added, first deploy done
- [ ] `supabase/setup.sql` run (done for the current project)
- [ ] `/api/health` returns `"ok": true` on the live site
- [ ] Test enquiry from the contact page and the estimator: lead in Supabase, email in the inbox, auto-reply received
- [ ] `npm run check:links -- https://grittrix.com` passes
- [ ] Search Console and Bing Webmaster Tools verified, sitemap submitted, `npm run indexnow` run
- [ ] Google Business Profile created and verified
- [ ] GA4 key events marked; uptime monitors and log alert set up
- [ ] `responseTime` in `site.ts` set to the reply time you promise
