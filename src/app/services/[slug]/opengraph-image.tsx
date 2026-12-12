import { renderOg, ogSize, ogContentType } from '@/lib/og';
import { getService } from '@/lib/services';

export const runtime = 'edge';
export const size = ogSize;
export const contentType = ogContentType;
export const alt = 'Grittrix service';

export default function Image({ params }: { params: { slug: string } }) {
  const s = getService(params.slug);
  return renderOg({ eyebrow: s?.name ?? 'Services', title: s?.h1 ?? 'Software services in Uganda' });
}
