import { renderOg, ogSize, ogContentType } from '@/lib/og';

export const runtime = 'edge';
export const size = ogSize;
export const contentType = ogContentType;
export const alt = 'Grittrix: A software company in Kampala that builds and runs real products';

export default function Image() {
  return renderOg({ eyebrow: 'About', title: 'A software company in Kampala that builds and runs real products' });
}
