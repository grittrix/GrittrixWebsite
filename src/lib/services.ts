// The services Grittrix delivers. Each one gets its own page at /services/[slug].

export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  name: string;
  short: string;
  title: string;
  h1: string;
  description: string;
  intro: string;
  forWho: string[];
  included: string[];
  tech: string[];
  outcome: string;
  proof: { label: string; href: string; external?: boolean } | null;
  faqs: Faq[];
};

export const services: Service[] = [
  {
    slug: 'custom-software-development',
    name: 'Custom software development',
    short: 'Business systems built around how you actually work: inventory, point of sale, bookings, portals and dashboards.',
    title: 'Custom Software Development in Uganda',
    h1: 'Custom software development in Kampala, built around how your business works.',
    description:
      'Grittrix builds custom business software in Kampala, Uganda: inventory and POS systems, booking platforms, client portals, dashboards and integrations with Mobile Money and WhatsApp.',
    intro:
      'StockDesk, our own point-of-sale system, handles customer credit, Mobile Money and selling offline, because that is how shops here run. We build client systems the same way: around your real process, tested with your staff, and kept running after launch.',
    forWho: [
      'Shops, wholesalers and multi-branch businesses that have outgrown books and spreadsheets',
      'Schools, clinics, NGOs and service companies that need one system for records, payments and reports',
      'Founders who need a working first version of a product, not a slide deck',
    ],
    included: [
      'Discovery sessions to map your process and agree the scope in writing',
      'UI/UX design you can click through before we write code',
      'Web application with user roles, reports and data export',
      'Integrations: Mobile Money, WhatsApp, SMS, email and existing systems',
      'Deployment, staff training and a support period after launch',
    ],
    tech: ['React', 'Next.js', 'Node.js', 'Python', 'PostgreSQL', 'Supabase', 'Firebase'],
    outcome:
      'One system your team uses every day, with the numbers you need to run the business in one place.',
    proof: { label: 'See StockDesk, our own inventory and POS system', href: '/products' },
    faqs: [
      {
        q: 'How long does a custom system take to build?',
        a: 'It depends on scope. After a discovery session we give you a written plan with milestones and a delivery date before any work starts.',
      },
      {
        q: 'Can it work with Mobile Money and WhatsApp?',
        a: 'Yes. StockDesk takes MTN MoMo and Airtel Money and sends receipts on WhatsApp, and PhinCart takes Mobile Money at checkout. We build the same into client systems.',
      },
      {
        q: 'Do you support the system after launch?',
        a: 'Yes. Every project includes a support period, and we offer ongoing maintenance after that.',
      },
    ],
  },
  {
    slug: 'website-development',
    name: 'Website development',
    short: 'Fast, mobile-first websites for businesses, schools, churches and NGOs, set up to be found on Google.',
    title: 'Website Design and Development Company in Uganda',
    h1: 'Website development in Kampala: fast, mobile-first sites that bring in enquiries.',
    description:
      'Website design and development in Kampala, Uganda. Mobile-first business websites, e-commerce and CMS sites with SEO set up from day one. Packages from UGX 570,000.',
    intro:
      'Most of your visitors arrive on a phone, often on mobile data. We build websites that load fast, read clearly and make it easy to call, WhatsApp or buy, like PhinCart, Sikyomu Doctors Hospital and InStitchu.',
    forWho: [
      'Businesses that need a professional website that brings in enquiries',
      'Schools, hospitals, churches and NGOs that need to publish information people trust',
      'Shops that want to sell online and take Mobile Money or card payments',
    ],
    included: [
      'Custom design, no template look-alikes',
      'Mobile-first build tested on real phones',
      'SEO setup: titles, descriptions, sitemap and Google Search Console',
      'Contact forms, WhatsApp buttons and Google Maps',
      'CMS so your team can edit content, plus e-commerce where needed',
    ],
    tech: ['Next.js', 'React', 'Tailwind CSS', 'WordPress', 'Supabase'],
    outcome:
      'A website that loads quickly on a phone, shows up in search and turns visitors into calls and messages.',
    proof: { label: 'See websites we have built', href: '/work' },
    faqs: [
      {
        q: 'How much does a website cost?',
        a: 'Packages start at UGX 570,000 (USD 150) for a 1 to 3 page site. See the pricing page for every package.',
      },
      {
        q: 'Can I update the website myself?',
        a: 'Yes. From the Business package up we include a CMS so your team can edit pages and posts without code.',
      },
      {
        q: 'Will my website show up on Google?',
        a: 'Every site ships with the technical SEO in place and is submitted to Google Search Console. Ranking also depends on your content and competition, and we will tell you honestly what to expect.',
      },
    ],
  },
  {
    slug: 'mobile-app-development',
    name: 'Mobile app development',
    short: 'Android and iOS apps for customers and field teams, designed for real phones and real networks.',
    title: 'Mobile App Development Company in Uganda',
    h1: 'Mobile app development in Uganda for Android and iOS.',
    description:
      'Grittrix designs and builds Android and iOS apps in Kampala, Uganda: customer apps, marketplace apps and field-team apps that work on everyday phones and patchy networks.',
    intro:
      'Most phones in Uganda are mid-range Android devices on mobile data. We design apps that stay light, work when the network drops, and are easy for first-time users.',
    forWho: [
      'Businesses that want customers to order, book or pay from their phone',
      'Organisations with field teams collecting data or making sales away from the office',
      'Founders launching a marketplace or community product',
    ],
    included: [
      'UX design and clickable prototype',
      'Android and iOS apps from one codebase',
      'Offline support and sync where the network is unreliable',
      'Payments, push notifications and an admin dashboard',
      'Play Store and App Store publishing',
    ],
    tech: ['React Native', 'TypeScript', 'Supabase', 'Firebase', 'Node.js'],
    outcome:
      'An app your customers or staff can install from the store and use on the phones they already have.',
    proof: { label: 'See Nestly, our mobile-first student marketplace', href: '/products' },
    faqs: [
      {
        q: 'Do you build for both Android and iOS?',
        a: 'Yes. We build both from one codebase, which keeps the cost and the maintenance lower than two separate apps.',
      },
      {
        q: 'Will the app work without internet?',
        a: 'Where your users need it, we build offline mode so work is saved on the phone and synced when the connection returns.',
      },
      {
        q: 'Do you publish the app to the stores?',
        a: 'Yes. We prepare the listings and handle submission to Google Play and the App Store under your developer accounts.',
      },
    ],
  },
  {
    slug: 'ai-solutions',
    name: 'AI solutions and automation',
    short: 'Chatbots, document processing and workflow automation that take repetitive work off your team.',
    title: 'AI Solutions and Automation in Uganda',
    h1: 'AI solutions and automation for businesses in Uganda.',
    description:
      'Practical AI for businesses in Kampala and across Uganda: WhatsApp and website chatbots, document and data processing, reporting dashboards and workflow automation.',
    intro:
      'We use AI where it saves real time: answering common customer questions, reading documents, producing reports and moving data between systems so your team does not have to.',
    forWho: [
      'Teams answering the same customer questions on WhatsApp and phone every day',
      'Businesses re-typing data from forms, receipts or documents',
      'Managers who wait days for reports that could be ready every morning',
    ],
    included: [
      'Review of your workflows to find what is worth automating',
      'Chatbots for WhatsApp and your website, trained on your own information',
      'Document and data extraction into your systems',
      'Automated reports and dashboards',
      'Monitoring, human hand-off and staff training',
    ],
    tech: ['Python', 'OpenAI and Claude APIs', 'Node.js', 'Supabase', 'WhatsApp Business API'],
    outcome:
      'Hours of repetitive work handled automatically, with a person stepping in whenever the AI is not sure.',
    proof: null,
    faqs: [
      {
        q: 'Is AI right for my business?',
        a: 'Not always. We start by looking at your workflows and tell you plainly where automation will pay off and where it will not.',
      },
      {
        q: 'Can a chatbot answer in Luganda or other local languages?',
        a: 'Modern language models handle several local languages to some degree. We test with your real customer messages before launch and set it to hand over to a person when unsure.',
      },
      {
        q: 'What happens to our data?',
        a: 'Your data stays in accounts you control. We only send to AI providers what a task needs, and we document where data goes.',
      },
    ],
  },
  {
    slug: 'digital-training',
    name: 'Digital training',
    short: 'Hands-on training for your team on the systems we build and the digital tools you rely on.',
    title: 'Digital Skills Training for Teams in Kampala, Uganda',
    h1: 'Digital training for teams in Kampala.',
    description:
      'Hands-on digital training in Kampala, Uganda: staff training on new systems, digital tools and practical AI, delivered on-site or online, plus ongoing technical support.',
    intro:
      'New software only works if people use it. We train your staff in short, practical sessions on the tools they use every day, and stay available for questions after.',
    forWho: [
      'Teams moving from paper or spreadsheets to a new system',
      'Organisations that want staff confident with everyday digital and AI tools',
      'Businesses that need ongoing technical support after go-live',
    ],
    included: [
      'Training plan based on your team and the tools they use',
      'Hands-on sessions on-site in Kampala or online',
      'Simple guides and recordings your team can return to',
      'Follow-up support after the sessions',
    ],
    tech: ['Your systems', 'Google Workspace', 'Microsoft 365', 'AI assistants'],
    outcome: 'Staff who use the tools with confidence, and fewer calls asking how to do the basics.',
    proof: null,
    faqs: [
      {
        q: 'Do you train on-site?',
        a: 'Yes, in Kampala and nearby. We also run sessions online for teams elsewhere.',
      },
      {
        q: 'Can you train our staff on a system you did not build?',
        a: 'Yes. We learn the system first, then train your team on the tasks they actually do in it.',
      },
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
