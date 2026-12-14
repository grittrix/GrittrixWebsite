#!/usr/bin/env node
// Pre-launch link checker. Run against a running build:
//
//   npm run build && npm start            (in one terminal)
//   npm run check:links                    (in another; defaults to http://localhost:3000)
//   npm run check:links -- https://grittrix.com
//
// 1. Crawls every internal page from the home page and the sitemap, and checks
//    every internal link, image and asset answers 200.
// 2. Checks every old URL in the redirect map answers 301 and lands on a 200.
// Exits 1 if anything fails, so it can run in CI.
import { createRequire } from 'node:module';

const base = (process.argv[2] || process.env.SITE_URL || 'http://localhost:3000').replace(/\/$/, '');
const require = createRequire(import.meta.url);
const nextConfig = require('../next.config.js');

const failures = [];
const seenPages = new Set();
const checked = new Map();

async function status(url, method = 'GET') {
  if (checked.has(url)) return checked.get(url);
  let code;
  try {
    const res = await fetch(url, { method, redirect: 'manual' });
    code = res.status;
  } catch (e) {
    code = `error: ${e.message}`;
  }
  checked.set(url, code);
  return code;
}

function internal(href, from) {
  try {
    const u = new URL(href, from);
    if (u.origin !== new URL(base).origin) return null;
    u.hash = '';
    return u.toString();
  } catch {
    return null;
  }
}

async function crawl(url) {
  if (seenPages.has(url)) return;
  seenPages.add(url);
  const res = await fetch(url, { redirect: 'manual' }).catch((e) => ({ status: `error: ${e.message}` }));
  if (res.status !== 200) {
    failures.push(`${res.status}  ${url}`);
    return;
  }
  if (!(res.headers.get('content-type') || '').includes('text/html')) return;
  const html = await res.text();
  const refs = [...html.matchAll(/(?:href|src)="([^"#][^"]*)"/g)].map((m) => m[1].replace(/&amp;/g, '&'));
  for (const ref of refs) {
    if (/^(mailto:|tel:|data:|javascript:)/.test(ref)) continue;
    const u = internal(ref, url);
    if (!u) continue;
    const path = new URL(u).pathname;
    const isPage = !/\.[a-z0-9]{2,5}$/i.test(path) && !path.startsWith('/_next/') && !path.startsWith('/api/');
    if (isPage) {
      await crawl(u);
    } else {
      const code = await status(u);
      if (code !== 200) failures.push(`${code}  ${u}  (linked from ${url})`);
    }
  }
}

async function checkRedirects() {
  const rules = await nextConfig.redirects();
  let n = 0;
  for (const r of rules) {
    if (r.has) continue; // host-based rules (www -> apex) only apply in production
    const sample = r.source.replace(/:id\(([^|)]+)[^)]*\)/, '$1').replace(/:path\*/, 'old-page');
    const res = await fetch(base + sample, { redirect: 'manual' }).catch(() => null);
    const to = res?.headers.get('location');
    if (!res || res.status !== 301 || !to) {
      failures.push(`redirect ${sample}: expected 301, got ${res?.status}`);
      continue;
    }
    const landing = await status(new URL(to, base).toString());
    if (landing !== 200) failures.push(`redirect ${sample} -> ${to} lands on ${landing}`);
    n++;
  }
  return n;
}

const sitemap = await fetch(`${base}/sitemap.xml`).then((r) => r.text()).catch(() => '');
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(/^https?:\/\/[^/]+/, base));

await crawl(`${base}/`);
for (const u of sitemapUrls) await crawl(u);
for (const p of ['/robots.txt', '/sitemap.xml', '/llms.txt']) {
  const code = await status(base + p);
  if (code !== 200) failures.push(`${code}  ${base}${p}`);
}
const redirects = await checkRedirects();

console.log(`Pages crawled: ${seenPages.size}. Assets and links checked: ${checked.size}. Redirects checked: ${redirects}.`);
if (failures.length) {
  console.error(`\n${failures.length} problem(s):\n` + failures.map((f) => `  ${f}`).join('\n'));
  process.exit(1);
}
console.log('All links OK.');
