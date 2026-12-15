import { NextResponse, type NextRequest } from 'next/server';
import { handleLead } from '@/lib/leads/pipeline';
import { liveDeps } from '@/lib/leads/adapters';
import { site } from '@/lib/site';

export const dynamic = 'force-dynamic';

function allowedOrigins(req: NextRequest) {
  const list = [site.url, 'https://www.grittrix.com'];
  if (process.env.NODE_ENV !== 'production') list.push(req.nextUrl.origin);
  // On Vercel, also accept the deployment's own addresses (preview and
  // production *.vercel.app URLs), so forms work on preview links too.
  const vercel = [process.env.VERCEL_URL, process.env.VERCEL_BRANCH_URL, process.env.VERCEL_PROJECT_PRODUCTION_URL]
    .filter(Boolean)
    .map((host) => `https://${host}`);
  const extra = process.env.ALLOWED_ORIGINS?.split(',').map((s) => s.trim()).filter(Boolean) ?? [];
  return [...list, ...vercel, ...extra];
}

export async function POST(req: NextRequest) {
  let body: unknown = null;
  try {
    body = await req.json();
  } catch {
    body = null;
  }

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || req.ip || 'unknown';
  const result = await handleLead(
    body,
    {
      ip,
      origin: req.headers.get('origin'),
      contentType: req.headers.get('content-type'),
      allowedOrigins: allowedOrigins(req),
    },
    liveDeps
  );

  return NextResponse.json(result.body, { status: result.status, headers: { 'Cache-Control': 'no-store' } });
}
