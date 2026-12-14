import { renderOg, ogSize, ogContentType } from '@/lib/og';

export const runtime = 'edge';
export const size = ogSize;
export const contentType = ogContentType;
export const alt = 'Grittrix privacy policy';

export default function Image() {
  return renderOg({ eyebrow: 'Privacy', title: 'How Grittrix handles your information' });
}
