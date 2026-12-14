// Grittrix's own products, in display order. Descriptions come from each
// product's live site. Only list a product as live if it has a working URL.

export type Product = {
  slug: string;
  name: string;
  category: string;
  purpose: string;
  points: string[];
  url: string | null;
  image: string;
  /** 390x844 phone capture of the live site, for the home hero. */
  mobileImage?: string;
  imageAlt: string;
  applicationCategory: string;
};

export const products: Product[] = [
  {
    slug: 'stockdesk',
    name: 'StockDesk',
    category: 'Inventory Management System',
    purpose: 'Point of sale, stock control, customer credit and quotations for shops in Uganda, from one shop to many branches.',
    points: ['Works offline', 'Takes Mobile Money', 'Sends receipts on WhatsApp'],
    url: 'https://www.stockdeskinventory.com/',
    image: '/products/stockdesk.webp',
    mobileImage: '/products/mobile/stockdesk.webp',
    imageAlt: 'StockDesk home page: the till, stock book and profit report for your shop',
    applicationCategory: 'BusinessApplication',
  },
  {
    slug: 'travel',
    name: 'Grittrix Travel',
    category: 'Travel concierge',
    purpose: 'Tell us where you want to go and we coordinate flights, visa assistance, hotels, transfers, insurance and tours.',
    points: ['Flights and hotels', 'Visa assistance', 'Transfers, insurance and tours'],
    url: 'https://travel.grittrix.com/',
    image: '/products/travel.webp',
    mobileImage: '/products/mobile/travel.webp',
    imageAlt: 'Grittrix Travel home page: Travel the world. We will handle the details.',
    applicationCategory: 'TravelApplication',
  },
  {
    slug: 'abroad',
    name: 'Grittrix Abroad',
    category: 'Global education and mobility',
    purpose: 'Helping students and professionals plan study, work and moves abroad.',
    points: ['Study abroad', 'Work and mobility', 'Launching soon'],
    url: null,
    image: '/products/abroad.webp',
    imageAlt: 'Grittrix Abroad preview: global education and mobility',
    applicationCategory: 'EducationalApplication',
  },
  {
    slug: 'movies',
    name: 'Grittrix Movies',
    category: 'Streaming',
    purpose: 'A cinematic home for movies and TV shows. Free, with no subscription and no sign-up.',
    points: ['Movies and TV shows', 'No subscription', 'No sign-up'],
    url: 'https://movies.grittrix.com/',
    image: '/products/movies.webp',
    mobileImage: '/products/mobile/movies.webp',
    imageAlt: 'Grittrix Movies home page with featured titles',
    applicationCategory: 'EntertainmentApplication',
  },
  {
    slug: 'nestly',
    name: 'Nestly',
    category: 'Student marketplace',
    purpose: 'The campus platform where verified students buy and sell, find services, gigs and part-time jobs, and use Lost & Found.',
    points: ['Verified students', 'In-chat offers', 'Safe meetups'],
    url: 'https://nestly.grittrix.com/home',
    image: '/products/nestly.webp',
    mobileImage: '/products/mobile/nestly.webp',
    imageAlt: 'Nestly home page: buy, sell and get help from students near you',
    applicationCategory: 'ShoppingApplication',
  },
];

export const liveProducts = products.filter((p) => p.url);
