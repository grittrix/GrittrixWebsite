import { Analytics } from '@/components/Analytics';
import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { JsonLd } from '@/components/ui';
import { graph, organizationSchema, websiteSchema } from '@/lib/schema';
import { site } from '@/lib/site';

// next/font downloads these at build time and serves them from grittrix.com.
// Inter, variable with optical sizing: large headings use its tighter display cut automatically.
const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-sans', axes: ['opsz'] });
const mono = JetBrains_Mono({ subsets: ['latin'], display: 'swap', variable: '--font-mono', weight: ['400', '500'] });

export const viewport: Viewport = {
  themeColor: '#0A0A0A',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Software Development Company in Uganda | Grittrix', template: '%s | Grittrix' },
  description:
    'Grittrix is a software company in Kampala, Uganda building websites, mobile apps, business systems and AI products for clients in Uganda and worldwide.',
  applicationName: site.name,
  authors: [{ name: site.legalName, url: site.url }],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  ...(site.searchConsoleToken ? { verification: { google: site.searchConsoleToken } } : {}),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body className="flex min-h-screen flex-col">
        {/* Without JavaScript, show scroll-reveal content instead of leaving it hidden. */}
        <noscript>
          <style>{`[style*="opacity:0"],[style*="opacity: 0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <JsonLd data={graph(organizationSchema(), websiteSchema())} />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <Analytics />
        {site.gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${site.gaId}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${site.gaId}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
