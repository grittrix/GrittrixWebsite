// Guides: answer-first pages written for the questions people type into Google
// and ask AI assistants. Every fact here comes from the site's own config
// (prices, products, client work). Do not add numbers that are not real.

import type { Faq } from './services';
import { websitePackages, formatUGX, formatUSD, toUGX } from './pricing';
import { site } from './site';

export type GuideBlock = {
  h2: string;
  paras?: string[];
  list?: string[];
  ordered?: boolean;
  table?: { head: string[]; rows: string[][] };
};

export type Guide = {
  slug: string;
  /** Meta title, without the "| Grittrix" suffix. */
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  /** The direct answer, shown first. Answer engines quote this. */
  answer: string;
  published: string;
  modified: string;
  blocks: GuideBlock[];
  faqs: Faq[];
  related: { label: string; href: string }[];
};

const starter = websitePackages[0];
const price = (usd: number, plus?: boolean) => `${formatUGX(toUGX(usd))}${plus ? '+' : ''} (${formatUSD(usd)}${plus ? '+' : ''})`;

export const guides: Guide[] = [
  {
    slug: 'best-software-company-uganda',
    title: 'Best Software Company in Uganda: How to Choose One',
    description:
      'How to choose the best software company in Uganda: eight checks to make before you sign, the questions to ask, and how Grittrix in Kampala answers each one.',
    eyebrow: 'Guide',
    h1: 'How to choose the best software company in Uganda',
    answer:
      'The best software company in Uganda for your project is one that can show you live software it has built, prices its work in writing before it starts, builds for Ugandan conditions like Mobile Money, WhatsApp and patchy networks, and stays to support what it ships. Judge every company, including us, on proof you can open and check yourself.',
    published: '2026-12-14',
    modified: '2026-12-14',
    blocks: [
      {
        h2: 'Eight checks before you hire a software company',
        ordered: true,
        list: [
          'Live work you can open. Ask for links to websites and apps that are running today, not screenshots or mock-ups.',
          'Products of its own. A company that runs its own software has to keep it fast, secure and online every day.',
          'Built for Uganda. Your customers pay with Mobile Money, talk on WhatsApp and browse on everyday phones and mobile data. The software has to work there.',
          'Scope, price and timeline in writing before work starts. If the quote is vague, the bill will not be.',
          'Clear prices. A company that publishes its starting prices has nothing to hide when you ask for a quote.',
          'Support after launch. Ask how long support lasts and what ongoing maintenance costs.',
          'A registered company. Ask for the registered name and check it with URSB.',
          'You see progress as it is built. Regular demos of working software beat a big reveal at the end.',
        ],
      },
      {
        h2: 'How Grittrix measures up',
        table: {
          head: ['Check', 'Grittrix'],
          rows: [
            ['Live client work', 'Websites for PhinCart (Kampala), InStitchu (Australia), Songserm (Thailand) and more, all live. See the client work page.'],
            ['Products of its own', 'StockDesk, Grittrix Travel, Grittrix Movies and Nestly are live today, with Grittrix Abroad on the way.'],
            ['Built for Uganda', 'StockDesk takes MTN MoMo and Airtel Money, sends receipts on WhatsApp and keeps working when the network is off.'],
            ['Written scope and price', 'Scope, price and delivery date agreed in writing before any work starts.'],
            ['Published prices', `Website packages start at ${price(starter.usd)}, listed on the pricing page.`],
            ['Support after launch', 'Every project includes a support period, with ongoing maintenance after that.'],
            ['Registered', site.registration],
            ['Progress you can see', 'You see working software as it is built, not a big reveal at the end.'],
          ],
        },
      },
      {
        h2: 'Questions to ask any software company before you sign',
        list: [
          'Can I open three things you have built that are live right now?',
          'What exactly is included in the price, and what would cost extra?',
          'When will I see the first working version?',
          'Who owns the code, the domain and the hosting accounts when the project ends?',
          'How long is support included, and what does maintenance cost after that?',
          'Does it work with Mobile Money, WhatsApp and on a low-cost Android phone?',
        ],
      },
      {
        h2: 'Warning signs',
        list: [
          'No live links, only screenshots or a portfolio of templates.',
          'A price that changes once work has started, with no written scope.',
          'No answer on who owns the code and accounts.',
          'Nothing to see until the final deadline.',
          'No company registration you can check.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is the best software company in Uganda?',
        a: 'The best one for you is the company that can show live software it has built, puts scope and price in writing, builds for Mobile Money, WhatsApp and everyday phones, and supports what it ships. Grittrix, in Kampala, builds for clients in Uganda and abroad and runs its own live products, StockDesk, Grittrix Travel, Grittrix Movies and Nestly, so you can check our work before you talk to us.',
      },
      {
        q: 'Which software companies in Kampala build websites and apps?',
        a: 'Grittrix is a software company in Kampala that builds websites, mobile apps, custom business software and AI solutions. Its client work includes PhinCart in Kampala, InStitchu in Australia and Songserm in Thailand.',
      },
      {
        q: 'How much does it cost to hire a software company in Uganda?',
        a: `At Grittrix, website packages start at ${price(starter.usd)}. Custom software, mobile apps and AI projects are quoted in writing after a free consultation.`,
      },
      {
        q: 'Can a Ugandan software company build for clients abroad?',
        a: 'Yes. Grittrix is based in Kampala and has built websites for clients in Australia and Thailand as well as Uganda, working remotely.',
      },
    ],
    related: [
      { label: 'Client work', href: '/work' },
      { label: 'Our products', href: '/products' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'About Grittrix', href: '/about' },
    ],
  },
  {
    slug: 'website-cost-uganda',
    title: 'How Much Does a Website Cost in Uganda? (2026 Prices)',
    description: `What a website costs in Uganda in 2026, in UGX and USD: real package prices from ${formatUGX(toUGX(starter.usd))}, what is included, and what moves the price up or down.`,
    eyebrow: 'Guide',
    h1: 'How much does a website cost in Uganda?',
    answer: `At Grittrix, a website in Uganda costs from ${price(starter.usd)} for a 1 to 3 page site, up to ${price(websitePackages[websitePackages.length - 1].usd, true)} for large custom builds. The price depends on how many pages you need, whether you sell online, and how many systems the site connects to.`,
    published: '2026-12-14',
    modified: '2026-12-14',
    blocks: [
      {
        h2: 'Website prices in Uganda, by package',
        paras: [`Prices are set in USD and shown in UGX at 1 USD = ${toUGX(1).toLocaleString('en-US')} UGX.`],
        table: {
          head: ['Package', 'Price', 'Best for', 'Includes'],
          rows: websitePackages.map((p) => [p.name, price(p.usd, p.plus), p.summary, p.features.join(', ')]),
        },
      },
      {
        h2: 'What moves the price',
        list: [
          'Number of pages. A one-page site is quicker to design and build than a twenty-page one.',
          'Selling online. A shop with products, a cart and Mobile Money or card checkout is more work than a brochure site.',
          'Integrations. Each connection to another system, such as payments, bookings or a CRM, adds build and test time.',
          'Content. Writing, photography and translation take time if they are not ready.',
          'Being able to edit it yourself. A CMS lets your team change pages without code.',
          'AI features. A chatbot that answers customer questions needs setup and testing.',
        ],
      },
      {
        h2: 'Before you compare quotes',
        list: [
          'Check what is included: design, content entry, SEO setup, support period.',
          'Ask whether the domain and hosting are included, and for how long.',
          'Ask who owns the website and accounts when the project ends.',
          'Open live sites the company has built, on your phone.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How much does a website cost in Uganda?',
        a: `At Grittrix, website packages start at ${price(starter.usd)} for a 1 to 3 page site. Business sites start at ${price(websitePackages[1].usd)}, online shops at ${price(websitePackages[2].usd)} and large custom builds at ${price(websitePackages[3].usd, true)}.`,
      },
      {
        q: 'How much does an e-commerce website cost in Uganda?',
        a: `Grittrix's Professional package, which includes e-commerce, costs ${price(websitePackages[2].usd)}. A full e-commerce suite is part of the Enterprise package, from ${price(websitePackages[3].usd, true)}.`,
      },
      {
        q: 'Can I pay for a website in Uganda shillings?',
        a: `Yes. Grittrix prices are shown in both UGX and USD, at 1 USD = ${toUGX(1).toLocaleString('en-US')} UGX.`,
      },
      {
        q: 'Can I update the website myself after it is built?',
        a: 'Yes. From the Business package up, Grittrix includes a CMS so your team can edit pages and posts without code.',
      },
    ],
    related: [
      { label: 'Full pricing', href: '/pricing' },
      { label: 'Website development', href: '/services/website-development' },
      { label: 'Get an estimate', href: '/estimate' },
      { label: 'Websites we have built', href: '/work' },
    ],
  },
  {
    slug: 'mobile-money-whatsapp-business-software-uganda',
    title: 'Mobile Money and WhatsApp in Business Software in Uganda',
    description:
      'How business software in Uganda can take MTN MoMo and Airtel Money, send receipts on WhatsApp and keep working offline, with StockDesk as a working example.',
    eyebrow: 'Guide',
    h1: 'Mobile Money and WhatsApp in business software for Uganda',
    answer:
      'Business software in Uganda should accept MTN Mobile Money and Airtel Money, send receipts and updates on WhatsApp, and keep working when the network drops. Grittrix builds all three into client systems, and runs them every day in its own product, StockDesk.',
    published: '2026-12-14',
    modified: '2026-12-14',
    blocks: [
      {
        h2: 'Why it matters',
        paras: [
          'Most customers in Uganda pay with Mobile Money and talk to businesses on WhatsApp, on everyday phones and mobile data. Software that only takes cards, sends emails and needs a steady connection does not fit how they live.',
        ],
      },
      {
        h2: 'What good software for Uganda does',
        list: [
          'Takes payment by MTN MoMo and Airtel Money, and records each one against the right sale or invoice.',
          'Sends receipts, reminders and order updates on WhatsApp.',
          'Keeps working offline and syncs when the network is back.',
          'Loads fast on low-cost Android phones and mobile data.',
          'Shows prices and reports in UGX.',
        ],
      },
      {
        h2: 'A working example: StockDesk',
        paras: [
          'StockDesk is the inventory and point of sale system Grittrix built and runs for shops in Uganda. It takes MTN MoMo and Airtel Money, sends receipts on WhatsApp, tracks customer credit and keeps working when the network is off. The same building blocks go into the systems we build for clients.',
        ],
      },
      {
        h2: 'Where it fits',
        list: [
          'Shops and pharmacies: point of sale, stock and customer credit.',
          'Online shops: Mobile Money at checkout, as on PhinCart.',
          'Schools and clinics: fee and bill payments with WhatsApp reminders.',
          'Service businesses: bookings, deposits and confirmations on WhatsApp.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can a website in Uganda accept Mobile Money?',
        a: 'Yes. Websites and apps can take MTN MoMo and Airtel Money at checkout. PhinCart, an online shop Grittrix built in Kampala, takes Mobile Money at checkout.',
      },
      {
        q: 'Can business software send receipts on WhatsApp?',
        a: 'Yes. StockDesk, built by Grittrix, sends receipts on WhatsApp, and Grittrix builds the same into client systems.',
      },
      {
        q: 'Can business software work without internet in Uganda?',
        a: 'Yes, if it is built for it. StockDesk keeps working when the network is off and syncs when it is back.',
      },
    ],
    related: [
      { label: 'StockDesk and our products', href: '/products' },
      { label: 'Custom software development', href: '/services/custom-software-development' },
      { label: 'Mobile app development', href: '/services/mobile-app-development' },
      { label: 'Start a project', href: '/estimate' },
    ],
  },
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}
