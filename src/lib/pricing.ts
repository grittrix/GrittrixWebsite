// All prices live here. USD is the source; UGX is derived from the rate below.
// A null price means "quoted after a free consultation". Never invent one.

export const USD_TO_UGX = 3800;

export function toUGX(usd: number) {
  return Math.round(usd * USD_TO_UGX);
}

export function formatUGX(amount: number) {
  return `UGX ${amount.toLocaleString('en-US')}`;
}

export function formatUSD(amount: number) {
  return `USD ${amount.toLocaleString('en-US')}`;
}

export type Package = {
  name: string;
  usd: number;
  plus?: boolean;
  summary: string;
  features: string[];
  featured?: boolean;
};

export const websitePackages: Package[] = [
  {
    name: 'Starter',
    usd: 150,
    summary: 'For personal sites and new businesses.',
    features: ['1 to 3 page website', 'Custom UI/UX design', 'Mobile responsive', 'Basic SEO setup', 'Contact form', '1 week support'],
  },
  {
    name: 'Business',
    usd: 250,
    summary: 'For small businesses and professionals.',
    features: ['Up to 5 pages', 'Custom UI/UX design', 'Mobile responsive', 'Advanced SEO setup', 'CMS so you can edit content', 'Basic AI chatbot', '2 weeks support'],
  },
  {
    name: 'Professional',
    usd: 500,
    summary: 'For growing businesses that sell online.',
    features: ['Up to 10 pages', 'Premium custom design', 'E-commerce', 'AI chatbot with natural language', 'Up to 3 API integrations', 'Performance optimisation', '1 month priority support'],
    featured: true,
  },
  {
    name: 'Enterprise',
    usd: 750,
    plus: true,
    summary: 'For large sites and custom builds.',
    features: ['Unlimited pages', 'Custom design system', 'Full e-commerce suite', 'Custom AI integration', 'API development', 'Dedicated project manager', 'Ongoing support and maintenance'],
  },
];

// Starting prices for the other services. Fill in when confirmed by the owner.
export const serviceStartingPrices: Record<string, number | null> = {
  'custom-software-development': null,
  'website-development': 150,
  'mobile-app-development': null,
  'ai-solutions': null,
  'digital-training': null,
};
