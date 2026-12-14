// GET /api/health: for uptime monitors (UptimeRobot, Better Stack, Google Cloud).
// Returns 200 when the site is up and every lead service is configured, 503
// when the site is up but leads would not be saved or emailed. Names which
// services are missing, never their values.
export const dynamic = 'force-dynamic';

const has = (k: string) => Boolean(process.env[k]?.trim());

export function GET() {
  const checks = {
    supabase: has('SUPABASE_URL') && has('SUPABASE_SERVICE_ROLE_KEY'),
    resend: has('RESEND_API_KEY'),
    turnstile: has('TURNSTILE_SECRET_KEY') && has('NEXT_PUBLIC_TURNSTILE_SITE_KEY'),
    ipHashSalt: has('IP_HASH_SALT'),
  };
  const ok = Object.values(checks).every(Boolean);
  return Response.json(
    { ok, checks, time: new Date().toISOString() },
    { status: ok ? 200 : 503, headers: { 'Cache-Control': 'no-store' } }
  );
}
