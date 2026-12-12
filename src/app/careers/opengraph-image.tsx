import { renderOg, ogSize, ogContentType } from '@/lib/og';

export const runtime = 'edge';
export const size = ogSize;
export const contentType = ogContentType;
export const alt = 'Grittrix: Build software people in Uganda use';

export default function Image() {
  return renderOg({ eyebrow: 'Careers', title: 'Build software people in Uganda use' });
}
