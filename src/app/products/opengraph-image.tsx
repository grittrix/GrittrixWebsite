import { renderOg, ogSize, ogContentType } from '@/lib/og';

export const runtime = 'edge';
export const size = ogSize;
export const contentType = ogContentType;
export const alt = 'Grittrix: StockDesk, Travel, Abroad, Movies and Nestly';

export default function Image() {
  return renderOg({ eyebrow: 'Products', title: 'StockDesk, Travel, Abroad, Movies and Nestly' });
}
