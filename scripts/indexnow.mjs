// Tells Bing, Yandex and other IndexNow engines that pages changed, so they
// recrawl now instead of in days. Bing's index also feeds ChatGPT search and Copilot.
// Run after each deploy:  npm run indexnow
// The key is public by design: it is served at https://grittrix.com/6a2e1c1a97933483e27b3abdc2fdf1c4.txt

const SITE = process.env.SITE_URL || 'https://grittrix.com';
const KEY = '6a2e1c1a97933483e27b3abdc2fdf1c4';

const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!urlList.length) {
  console.error('No URLs found in the sitemap.');
  process.exit(1);
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urlList.length} URLs`);
if (res.status >= 300) process.exit(1);
