// GET /api/health: for uptime monitors (UptimeRobot, Better Stack, Google Cloud).
// 200 when leads will be saved and emailed, 503 when they would not.
// Checks that the leads table is reachable, not just that keys exist.
// Names what is missing, never key values. Turnstile is reported but optional.
export const dynamic = 'force-dynamic';

const env = (k: string) => process.env[k]?.trim() || '';

async function leadsTable(): Promise<'ok' | 'missing keys' | 'table missing' | 'unreachable'> {
  const url = env('SUPABASE_URL');
  const key = env('SUPABASE_SERVICE_ROLE_KEY');
  if (!url || !key) return 'missing keys';
  try {
    const res = await fetch(`${url}/rest/v1/leads?select=id&limit=1`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
      cache: 'no-store',
      signal: AbortSignal.timeout(5000),
    });
    if (res.ok) return 'ok';
    return res.status === 404 ? 'table missing' : 'unreachable';
  } catch {
    return 'unreachable';
  }
}

export async function GET() {
  const supabase = await leadsTable();
  const checks = {
    supabase,
    resend: env('RESEND_API_KEY') ? 'ok' : 'missing keys',
    ipHashSalt: env('IP_HASH_SALT') ? 'ok' : 'missing',
    turnstile: env('TURNSTILE_SECRET_KEY') && env('NEXT_PUBLIC_TURNSTILE_SITE_KEY') ? 'ok' : 'not set (optional, forms still work)',
  };
  const ok = supabase === 'ok' && checks.resend === 'ok' && checks.ipHashSalt === 'ok';
  return Response.json(
    { ok, checks, time: new Date().toISOString() },
    { status: ok ? 200 : 503, headers: { 'Cache-Control': 'no-store' } }
  );
}
