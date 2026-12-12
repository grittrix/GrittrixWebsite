import { renderOg, ogSize, ogContentType } from '@/lib/og';

export const runtime = 'edge';
export const size = ogSize;
export const contentType = ogContentType;
export const alt = 'Grittrix: Website packages from UGX 570,000';

export default function Image() {
  return renderOg({ eyebrow: 'Pricing', title: 'Website packages from UGX 570,000' });
}
