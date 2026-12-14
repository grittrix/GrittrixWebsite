import { renderOg, ogSize, ogContentType } from '@/lib/og';
import { getGuide } from '@/lib/guides';

export const runtime = 'edge';
export const size = ogSize;
export const contentType = ogContentType;
export const alt = 'Grittrix guide';

export default function Image({ params }: { params: { slug: string } }) {
  const g = getGuide(params.slug);
  return renderOg({ eyebrow: 'Grittrix guide', title: g?.h1 ?? 'Guides' });
}
