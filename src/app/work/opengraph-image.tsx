import { renderOg, ogSize, ogContentType } from '@/lib/og';

export const runtime = 'edge';
export const size = ogSize;
export const contentType = ogContentType;
export const alt = 'Grittrix client work: built in Kampala, live around the world';

export default function Image() {
  return renderOg({ eyebrow: 'Client work', title: 'Built in Kampala. Live around the world.' });
}
