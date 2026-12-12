import { renderOg, ogSize, ogContentType } from '@/lib/og';

export const runtime = 'edge';
export const size = ogSize;
export const contentType = ogContentType;
export const alt = 'Grittrix: Talk to us: hello@grittrix.com';

export default function Image() {
  return renderOg({ eyebrow: 'Contact', title: 'Talk to us: hello@grittrix.com' });
}
