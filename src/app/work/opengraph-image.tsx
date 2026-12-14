import { renderOg, ogSize, ogContentType } from '@/lib/og';

export const runtime = 'edge';
export const size = ogSize;
export const contentType = ogContentType;
export const alt = 'Grittrix: Live websites for Ugandan organisations';

export default function Image() {
  return renderOg({ eyebrow: 'Client work', title: 'Live websites for Ugandan organisations' });
}
