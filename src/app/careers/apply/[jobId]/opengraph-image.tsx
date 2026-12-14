import { renderOg, ogSize, ogContentType } from '@/lib/og';
import { jobs } from '@/lib/content';

export const runtime = 'edge';
export const size = ogSize;
export const contentType = ogContentType;
export const alt = 'Job opening at Grittrix';

export default function Image({ params }: { params: { jobId: string } }) {
  const job = jobs.find((j) => j.id === params.jobId);
  return renderOg({ eyebrow: 'Careers · We are hiring', title: job?.title ?? 'Build software people in Uganda use' });
}
