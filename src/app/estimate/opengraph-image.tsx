import { renderOg, ogSize, ogContentType } from '@/lib/og';

export const runtime = 'edge';
export const size = ogSize;
export const contentType = ogContentType;
export const alt = 'Grittrix: Tell us about your project';

export default function Image() {
  return renderOg({ eyebrow: 'Project estimator', title: 'Tell us about your project' });
}
