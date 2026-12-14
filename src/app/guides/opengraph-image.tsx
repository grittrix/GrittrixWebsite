import { renderOg, ogSize, ogContentType } from '@/lib/og';

export const runtime = 'edge';
export const size = ogSize;
export const contentType = ogContentType;
export const alt = 'Grittrix guides: software, websites and apps in Uganda';

export default function Image() {
  return renderOg({ eyebrow: 'Guides', title: 'Straight answers on software, websites and apps in Uganda' });
}
