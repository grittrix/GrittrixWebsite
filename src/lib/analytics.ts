// GA4 events and lead attribution, browser only.
//
// Events sent (all as GA4 custom events, see README "Analytics"):
//   form_start           first interaction with any lead form   { form_type }
//   form_submit          a lead form was sent successfully      { form_type }
//   estimator_complete   the project estimator was sent         { services, budget, timeline }
//   whatsapp_click       any wa.me link                         { link_location }
//   product_click        a link out to one of our products      { product, link_location }
//   phone_click / email_click   tel: and mailto: links         { link_location }
import { UTM_KEYS } from '@/lib/leads/utm';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function track(event: string, params: Record<string, string | number | undefined> = {}) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  window.gtag('event', event, { page_path: window.location.pathname, ...params });
}

// ---- Attribution ---------------------------------------------------------------
// Kept in localStorage for 90 days. A visit that arrives with UTM tags replaces
// what was stored, so the lead is credited to the latest paid or tagged campaign.
type Stored = { landingPage: string; referrer: string; utm: Record<string, string>; at: number };
const KEY = 'grittrix.attribution';
const TTL = 90 * 24 * 60 * 60 * 1000;

function read(): Stored | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const v = JSON.parse(raw) as Stored;
    return Date.now() - v.at < TTL ? v : null;
  } catch {
    return null;
  }
}

export function captureAttribution() {
  try {
    const url = new URL(window.location.href);
    const utm: Record<string, string> = {};
    for (const k of UTM_KEYS) {
      const v = url.searchParams.get(`utm_${k}`);
      if (v) utm[k] = v.slice(0, 150);
    }
    const existing = read();
    if (existing && Object.keys(utm).length === 0) return;
    const ref = document.referrer && !document.referrer.startsWith(window.location.origin) ? document.referrer.slice(0, 500) : '';
    const value: Stored = { landingPage: url.pathname.slice(0, 300), referrer: ref, utm, at: Date.now() };
    window.localStorage.setItem(KEY, JSON.stringify(value));
  } catch {
    // Storage can be blocked (private mode); attribution is best effort.
  }
}

// What every lead submission carries about where it came from.
export function attribution() {
  if (typeof window === 'undefined') return {};
  const a = read();
  return {
    sourcePage: window.location.pathname.slice(0, 300),
    landingPage: a?.landingPage ?? '',
    referrer: a?.referrer ?? '',
    utm: a?.utm ?? {},
  };
}
