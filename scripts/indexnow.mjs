// After a deploy: tell IndexNow search engines (Bing and others) every page in the live sitemap.
// The key is public by design; the file at /<key>.txt proves the site owns it.
const HOST = 'getrixflow.com';
const KEY = 'b1bebdae40ac71e63b0dcb0462c29b9f';
const ORIGIN = `https://${HOST}`;

const xml = async (url) => (await (await fetch(url)).text());
const locs = (text) => [...text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const index = locs(await xml(`${ORIGIN}/sitemap-index.xml`));
const urls = (await Promise.all(index.map(async (s) => locs(await xml(s))))).flat();
if (!urls.length) throw new Error('no URLs in the sitemap');
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${ORIGIN}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow: ${urls.length} URLs, HTTP ${res.status}`);
if (res.status >= 400) process.exit(1);
