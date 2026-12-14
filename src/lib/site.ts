// Brand facts used everywhere on the site. Change them here, nowhere else.

export const site = {
  name: 'Grittrix',
  legalName: 'Grittrix Technologies',
  url: 'https://grittrix.com',
  email: 'hello@grittrix.com',
  phone: '+256 756693840',
  phoneHref: 'tel:+256756693840',
  // All phone lines, shown on Contact and in the footer.
  phones: [
    { label: '+256 756693840', href: 'tel:+256756693840', e164: '+256756693840' },
    { label: '+256 742226839', href: 'tel:+256742226839', e164: '+256742226839' },
  ],
  whatsapp: 'https://wa.me/256756693840',
  city: 'Kampala',
  country: 'Uganda',
  founded: 2025,
  // One-sentence description reused in schema, the manifest and llms.txt.
  description:
    'Grittrix (Grittrix Technologies) is a software company in Kampala, Uganda that builds websites, mobile apps, custom business software and AI solutions for clients in Uganda and worldwide, and runs its own products.',
  slogan: 'Digitalising Uganda, one business at a time.',
  // Topics the company works in, for search and answer engines.
  knowsAbout: [
    'Software development',
    'Website development',
    'Web design',
    'Mobile app development',
    'Custom business software',
    'Inventory and point of sale systems',
    'E-commerce',
    'Artificial intelligence',
    'AI chatbots',
    'Business automation',
    'Mobile Money integration',
    'WhatsApp integration',
    'Search engine optimisation',
    'Digital skills training',
  ],
  registration: 'Grittrix Technologies, registered in Uganda (URSB).',
  // Confirmed by the owner before it is shown.
  responseTime: null as string | null,
  founder: {
    name: 'Nkangi Disan',
    role: 'Founder and CEO',
    linkedin: 'https://www.linkedin.com/in/nkangi-disan-7ab2b62a9/',
  },
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/grittrix/' },
    { label: 'X', href: 'https://x.com/grittrix' },
    { label: 'Facebook', href: 'https://www.facebook.com/Grittrix/' },
    { label: 'Instagram', href: 'https://www.instagram.com/grittrix/' },
    { label: 'YouTube', href: 'https://www.youtube.com/@grittrix' },
    { label: 'TikTok', href: 'https://www.tiktok.com/@grittrix' },
  ],
  gaId: process.env.NEXT_PUBLIC_GA_ID || 'G-TE9LW27EST',
  // The token from Search Console (HTML tag method), not the GA4 ID. A value
  // that looks like a GA4 ID (G-XXXX) was the old site's bug, so it is ignored.
  searchConsoleToken: gscToken(process.env.NEXT_PUBLIC_GSC_VERIFICATION),
} as const;

export function gscToken(value?: string) {
  const v = value?.trim() ?? '';
  return /^G-[A-Z0-9]+$/i.test(v) ? '' : v;
}

export function whatsappLink(text?: string) {
  return text ? `${site.whatsapp}?text=${encodeURIComponent(text)}` : site.whatsapp;
}

export const nav = [
  { href: '/products', label: 'Products' },
  { href: '/services', label: 'Services' },
  { href: '/work', label: 'Work' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
] as const;
