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
  // The token from Search Console (HTML tag method), not the GA4 ID.
  searchConsoleToken: process.env.NEXT_PUBLIC_GSC_VERIFICATION || '',
} as const;

export function whatsappLink(text?: string) {
  return text ? `${site.whatsapp}?text=${encodeURIComponent(text)}` : site.whatsapp;
}

export const nav = [
  { href: '/services', label: 'Services' },
  { href: '/products', label: 'Products' },
  { href: '/work', label: 'Work' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/about', label: 'About' },
  { href: '/careers', label: 'Careers' },
  { href: '/contact', label: 'Contact' },
] as const;
