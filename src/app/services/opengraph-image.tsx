import { renderOg, ogSize, ogContentType } from '@/lib/og';

export const runtime = 'edge';
export const size = ogSize;
export const contentType = ogContentType;
export const alt = 'Grittrix: Software services for businesses in Uganda';

export default function Image() {
  return renderOg({ eyebrow: 'Services', title: 'Software services for businesses in Uganda' });
}
