// Portfolio, team, careers and FAQs.
import type { Faq } from './services';

export type Work = {
  slug: string;
  name: string;
  sector: string;
  location: string;
  summary: string; // in the client's own words, from their site
  url: string;
  image: string;
};

// Client websites built by Grittrix. Summaries come from each live site.
export const work: Work[] = [
  {
    slug: 'phincart',
    name: 'PhinCart',
    sector: 'E-commerce',
    location: 'Kampala',
    summary: 'Fashion, perfumes, bags and watches, with delivery in Kampala and payment by Mobile Money, card or cash on delivery.',
    url: 'https://phincart.com/',
    image: '/work/phincart.webp',
  },
  {
    slug: 'institchu',
    name: 'InStitchu',
    sector: 'E-commerce',
    location: 'Australia',
    summary: 'Custom-tailored suits, tuxedos, shirts and chinos made to each customer’s measurements, designed online or fitted in a showroom.',
    url: 'https://institchu.com/',
    image: '/work/institchu.webp',
  },
  {
    slug: 'songserm',
    name: 'Songserm',
    sector: 'Travel and booking',
    location: 'Thailand',
    summary: 'Express ferry booking to Koh Samui, Koh Phangan, Koh Tao and Surat Thani across the Gulf of Thailand.',
    url: 'https://songserm.com/',
    image: '/work/songserm.webp',
  },
  {
    slug: 'sikyomu',
    name: 'Sikyomu Doctors Hospital',
    sector: 'Healthcare',
    location: 'Bulaga, Kampala',
    summary: 'Outpatient, maternity, paediatric, dental and specialist care on Mityana Road. Patients can book appointments online.',
    url: 'https://www.sikyomudoctorshospital.com/',
    image: '/work/sikyomu.webp',
  },
  {
    slug: 'orchards-of-hope',
    name: 'Orchards of Hope Children’s Foundation',
    sector: 'Non-profit',
    location: 'Uganda',
    summary: 'A Christian non-profit transforming the lives of vulnerable and orphaned children through education, health and community empowerment.',
    url: 'https://www.orchardsofhopeuganda.com/',
    image: '/work/orchards-of-hope.webp',
  },
  {
    slug: 'wonder-christian-centre',
    name: 'Wonder Christian Centre',
    sector: 'Church',
    location: 'Kampala',
    summary: 'A family church shaping destinies through worship, outreach, discipleship and community impact.',
    url: 'https://www.shapingdestinies.com/',
    image: '/work/wonder-christian-centre.webp',
  },
  {
    slug: 'oasis-funeral-services',
    name: 'Oasis Funeral Service',
    sector: 'Services',
    location: 'Kampala',
    summary: 'Affordable, professional funeral assistance across Uganda, from arrangements to burial, with online booking.',
    url: 'https://www.oasisfuneralservices.com/',
    image: '/work/oasis-funeral-services.webp',
  },
  {
    slug: 'pacifique-essence',
    name: 'Pacifique Essence',
    sector: 'Creative studio',
    location: 'Kampala',
    summary: 'A branding and visual storytelling studio: design, photography, videography, print and consulting under one roof.',
    url: 'https://pacifiqueessence.grittrix.com/',
    image: '/work/pacifique-essence.webp',
  },
];

export type Member = { name: string; role: string; bio: string; image: string; linkedin: string; focus: string };

export const team: Member[] = [
  {
    name: 'Nkangi Disan',
    role: 'Founder and CEO',
    bio: 'Founded Grittrix and leads its products, clients and direction.',
    image: '/team/nkangi-disan.webp',
    focus: '50% 30%',
    linkedin: 'https://www.linkedin.com/in/nkangi-disan-7ab2b62a9/',
  },
  {
    name: 'Lubega Mahad',
    role: 'Chief Technology Officer',
    bio: 'Leads engineering: architecture, cloud infrastructure and AI development.',
    image: '/team/lubega-mahad.webp',
    focus: '35% 45%',
    linkedin: 'https://www.linkedin.com/in/mahad-ishaaq-lubega-021540322/',
  },
  {
    name: 'Kaboggoza Daniel',
    role: 'System Architect',
    bio: 'Designs the technical architecture behind Grittrix products so they scale, stay secure and stay reliable.',
    image: '/team/kaboggoza-daniel.webp',
    focus: '50% 35%',
    linkedin: 'https://www.linkedin.com/in/kaboggoza-daniel-8503bb274/',
  },
  {
    name: 'Ashumbusha Emmanuel',
    role: 'Chief Operations Officer',
    bio: 'Runs delivery and operations, turning plans into shipped projects.',
    image: '/team/ashumbusha-emmanuel.webp',
    focus: '50% 25%',
    linkedin: 'https://www.linkedin.com/in/ashumbusha-emmanuel-124059335/',
  },
  {
    name: 'Mugenyi Abaasi',
    role: 'Chief Marketing Officer',
    bio: 'Leads brand and growth, and how Grittrix reaches clients across Uganda and beyond.',
    image: '/team/mugenyi-abaasi.webp',
    focus: '45% 30%',
    linkedin: 'https://www.linkedin.com/in/mugenyi-abaasi-babbb0339/',
  },
];

export type Job = {
  id: string;
  title: string;
  team: string;
  location: string;
  type: string;
  summary: string;
  youWill: string[];
  lookingFor: string[];
};

// Dates Google for Jobs shows. When roles are still open on the closing date,
// move both dates forward; when a role is filled, remove it from the list.
export const jobsPosted = '2026-12-13';
export const jobsValidThrough = '2027-03-31T23:59:59+03:00';

export const jobs: Job[] = [
  {
    id: 'software-engineer',
    title: 'Software Engineer (Frontend and Backend)',
    team: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
    summary: 'Build and scale the web platforms behind Grittrix products and client projects.',
    youWill: ['Ship features across the frontend and backend', 'Work on live products used every day', 'Review code and improve how we build'],
    lookingFor: ['Experience with React, Next.js, Node.js or Python', 'Projects you can show us', 'Care for speed, accessibility and clean code'],
  },
  {
    id: 'data-scientist-ml',
    title: 'Data Scientist / ML Engineer',
    team: 'AI',
    location: 'Remote',
    type: 'Full-time',
    summary: 'Build the models and data pipelines behind our AI solutions.',
    youWill: ['Turn messy business data into useful models', 'Put models into production, not just notebooks', 'Measure what works and explain it plainly'],
    lookingFor: ['Strong analytical skills', 'Experience with ML frameworks', 'Python and SQL'],
  },
  {
    id: 'ui-ux-designer',
    title: 'UI/UX Designer',
    team: 'Design',
    location: 'Remote',
    type: 'Full-time',
    summary: 'Design clear, accessible interfaces for our products and client projects.',
    youWill: ['Run research and turn it into flows and prototypes', 'Design for everyday phones and slow networks', 'Work closely with engineers through launch'],
    lookingFor: ['A portfolio that shows your process', 'Figma or similar', 'An eye for accessibility'],
  },
  {
    id: 'business-development-sales',
    title: 'Business Development and Sales',
    team: 'Growth',
    location: 'Remote',
    type: 'Full-time',
    summary: 'Find new clients and partners and grow Grittrix across the region.',
    youWill: ['Meet businesses and understand what they need', 'Turn conversations into clear proposals', 'Build long-term client relationships'],
    lookingFor: ['Excellent communication', 'Interest in technology', 'A track record of closing deals'],
  },
  {
    id: 'industry-advisor',
    title: 'Industry Advisor (Health, Agriculture, Education)',
    team: 'Advisory',
    location: 'Remote',
    type: 'Contract',
    summary: 'Guide our product and client work with deep knowledge of your sector.',
    youWill: ['Review product ideas against how your sector really works', 'Open doors to partners and pilots', 'Advise on regulation and adoption'],
    lookingFor: ['Senior experience in health, agriculture or education', 'A network in the sector', 'Interest in technology'],
  },
];

export const homeFaqs: Faq[] = [
  {
    q: 'What is Grittrix?',
    a: 'Grittrix (legal name Grittrix Technologies) is a software company in Kampala, Uganda, founded in 2025. It builds websites, mobile apps, custom business software and AI solutions for clients in Uganda and worldwide, and runs its own products.',
  },
  {
    q: 'What does Grittrix build?',
    a: 'Websites, mobile apps, custom business software and AI automation. We also run our own products: StockDesk, Grittrix Travel, Grittrix Movies and Nestly.',
  },
  {
    q: 'Where is Grittrix based?',
    a: 'Kampala, Uganda. We work with clients across Uganda and abroad, on-site in Kampala or remotely.',
  },
  {
    q: 'Does Grittrix work with clients outside Uganda?',
    a: 'Yes. We have built websites for InStitchu, a custom tailor in Australia, and Songserm, a ferry operator in Thailand, as well as clients in Uganda such as PhinCart.',
  },
  {
    q: 'When was Grittrix founded, and is it registered?',
    a: 'Grittrix was founded in Kampala in 2025. It is registered in Uganda with URSB as Grittrix Technologies.',
  },
  {
    q: 'How much does a website cost?',
    a: 'Website packages start at UGX 570,000 (USD 150). Custom software, apps and AI projects are quoted after a free consultation. See the pricing page for details.',
  },
  {
    q: 'How do we start a project?',
    a: 'Use the project estimator or send us a message on WhatsApp. We agree the scope, price and timeline in writing before any work begins.',
  },
  {
    q: 'Do you offer support after launch?',
    a: 'Yes. Every project includes a support period, and we offer ongoing maintenance after that.',
  },
];
