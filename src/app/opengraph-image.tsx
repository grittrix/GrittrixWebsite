import { renderOg, ogSize, ogContentType } from '@/lib/og';

export const runtime = 'edge';
export const size = ogSize;
export const contentType = ogContentType;
export const alt = 'Grittrix: Websites, mobile apps and AI products';

export default function Image() {
  return renderOg({ eyebrow: 'Kampala, Uganda', title: 'Websites, mobile apps and AI products' });
}
