import type { MetadataRoute } from 'next';
import { services } from '@/lib/services';
import { jobs } from '@/lib/content';
import { guides } from '@/lib/guides';
import { site } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-12-14');
  const page = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: `${site.url}${path}`,
    lastModified,
    priority,
  });

  return [
    page('/', 1),
    page('/services', 0.9),
    ...services.map((s) => page(`/services/${s.slug}`, 0.9)),
    page('/products', 0.8),
    page('/work', 0.8),
    page('/pricing', 0.8),
    page('/estimate', 0.7),
    page('/guides', 0.7),
    ...guides.map((g) => page(`/guides/${g.slug}`, 0.8)),
    page('/about', 0.7),
    page('/contact', 0.7),
    page('/careers', 0.5),
    ...jobs.map((j) => page(`/careers/apply/${j.id}`, 0.4)),
    page('/faq', 0.5),
    page('/privacy', 0.2),
  ];
}
