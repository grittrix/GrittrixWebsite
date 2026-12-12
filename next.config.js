/** @type {import('next').NextConfig} */

const isProd = process.env.NODE_ENV === 'production';

// Third parties the site talks to: GA4 and Cloudflare Turnstile.
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://challenges.cloudflare.com" + (isProd ? '' : " 'unsafe-eval'"),
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.google-analytics.com https://www.googletagmanager.com",
  "font-src 'self'",
  "connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://challenges.cloudflare.com",
  "frame-src https://challenges.cloudflare.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  isProd ? 'upgrade-insecure-requests' : '',
].filter(Boolean).join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
];

// 301s for every retired URL, so no old link or search result ever 404s.
const redirects = [
  // Merch and blog -> home
  ['/merch', '/'],
  ['/merch/:path*', '/'],
  ['/blog', '/'],
  ['/blog/:path*', '/'],
  // Industries -> services
  ['/industries', '/services'],
  ['/industries/:path*', '/services'],
  // Design services and hosting -> pricing
  ['/design-services', '/pricing'],
  ['/hosting', '/pricing'],
  // Old placeholder products -> products
  ['/products/:id(CORE|Health|Retail|Agro|Learn)', '/products'],
  // Old service slugs -> new service pages
  ['/services/custom-applications', '/services/custom-software-development'],
  ['/services/integrations', '/services/custom-software-development'],
  ['/services/cloud-services', '/services/custom-software-development'],
  ['/services/ai-dashboards', '/services/ai-solutions'],
  ['/services/forecasting', '/services/ai-solutions'],
  ['/services/prediction-models', '/services/ai-solutions'],
  ['/services/data-analytics-services', '/services/ai-solutions'],
  ['/services/training-support', '/services/digital-training'],
  // Placeholder admin pages that had nothing behind them
  ['/admin', '/'],
  ['/admin/:path*', '/'],
  ['/login', '/'],
].map(([source, destination]) => ({ source, destination, statusCode: 301 })); // 301, not Next's default 308

const nextConfig = {
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    return [
      // www -> apex, once DNS for www exists
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.grittrix.com' }],
        destination: 'https://grittrix.com/:path*',
        statusCode: 301,
      },
      ...redirects,
    ];
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
};

module.exports = nextConfig;
