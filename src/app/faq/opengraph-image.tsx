import { renderOg, ogSize, ogContentType } from '@/lib/og';

export const runtime = 'edge';
export const size = ogSize;
export const contentType = ogContentType;
export const alt = 'Grittrix: Frequently asked questions';

export default function Image() {
  return renderOg({ eyebrow: 'FAQ', title: 'Frequently asked questions' });
}
