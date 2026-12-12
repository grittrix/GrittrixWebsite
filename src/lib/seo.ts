import type { Metadata } from 'next';
import { site } from './site';

// Every page gets its own title, description, canonical and social card.
// Titles are written in full ("... | Grittrix") so the format is exact.
export function pageMeta({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = title.endsWith('| Grittrix') ? title : `${title} | Grittrix`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: site.name,
      locale: 'en_UG',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      site: '@grittrix',
    },
  };
}
