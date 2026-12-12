// Runs in front of GitHub Pages on getrixflow.com. Two things only:
// 1. Markdown negotiation: a GET whose Accept header prefers text/markdown over text/html gets the
//    page's Markdown twin (/docs/ -> /docs.md, / -> /index.md) when one exists.
// 2. Link headers on HTML pages pointing to that twin and to llms.txt and the sitemap.
// Everything else (assets, the ACME challenge GitHub uses to renew the certificate) passes through.

const q = (accept, type) => {
  for (const part of accept.split(',')) {
    const [t, ...params] = part.trim().split(';');
    if (t.trim().toLowerCase() !== type) continue;
    const qp = params.map((p) => p.trim()).find((p) => p.startsWith('q='));
    return qp ? Number(qp.slice(2)) || 0 : 1;
  }
  return -1;
};

export const wantsMarkdown = (accept = '') => {
  const md = q(accept, 'text/markdown');
  return md > 0 && md >= q(accept, 'text/html');
};

// The Markdown twin of a page path, or null for anything that is not a page.
export function twinOf(pathname) {
  if (pathname === '/' || pathname === '/index.html') return '/index.md';
  if (pathname.startsWith('/.well-known/') || pathname.startsWith('/_astro/')) return null;
  if (!pathname.endsWith('/')) return null;
  return `${pathname.slice(0, -1)}.md`;
}

function withHeaders(res, extra) {
  const out = new Response(res.body, res);
  for (const [k, v] of Object.entries(extra)) out.headers.set(k, v);
  return out;
}

// Site search for agents: GET /.well-known/search?q=... over /search-index.json (built with the site).
const STOP = new Set(['a', 'an', 'and', 'the', 'to', 'of', 'in', 'on', 'for', 'is', 'it', 'how', 'do', 'i', 'can', 'what', 'with', 'my', 'does']);
export const terms = (q) => q.toLowerCase().split(/[^a-z0-9$]+/).filter((t) => t && !STOP.has(t));

export function rank(index, query, limit = 5) {
  const words = terms(query);
  if (!words.length) return [];
  return index
    .map((e) => {
      const title = e.title.toLowerCase();
      const text = e.text.toLowerCase();
      let score = 0;
      for (const w of words) {
        if (title.includes(w)) score += 3;
        score += Math.min(text.split(w).length - 1, 5);
      }
      return { e, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.e);
}

const md = (body, status = 200, extra = {}) =>
  new Response(body, { status, headers: { 'Content-Type': 'text/markdown; charset=utf-8', 'Accept-Query': 'text/plain', 'Cache-Control': 'public, max-age=300', ...extra } });

async function search(url) {
  const query = (url.searchParams.get('q') ?? '').trim().slice(0, 200);
  if (!query) return md('# Search results for: ""\n\nAdd a query: /.well-known/search?q=your+question\n', 400);
  const res = await fetch(new URL('/search-index.json', url));
  if (!res.ok) return md('# Search is unavailable\n\nTry again shortly, or read /llms-full.txt.\n', 503, { 'Retry-After': '60' });
  const hits = rank(await res.json(), query);
  const head = `# Search results for: "${query.replace(/"/g, "'")}"\n\n`;
  if (!hits.length) return md(`${head}No results. The whole site is in one file: ${url.origin}/llms-full.txt\n`);
  return md(head + hits.map((h) => `## [${h.title}](${h.url})\n\n${h.text}\n`).join('\n'));
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === '/.well-known/search' && (request.method === 'GET' || request.method === 'HEAD')) return search(url);
    const twin = twinOf(url.pathname);
    if (!twin || (request.method !== 'GET' && request.method !== 'HEAD')) return fetch(request);

    if (wantsMarkdown(request.headers.get('Accept') ?? '')) {
      const md = await fetch(new URL(twin, url), { method: request.method });
      if (md.ok) {
        return withHeaders(md, {
          'Content-Type': 'text/markdown; charset=utf-8',
          'Vary': 'Accept',
          'Link': `<${url.pathname}>; rel="canonical"`,
        });
      }
    }

    const res = await fetch(request);
    const type = res.headers.get('Content-Type') ?? '';
    if (!type.includes('text/html')) return res;
    return withHeaders(res, {
      'Vary': 'Accept',
      'Link': [
        `<${twin}>; rel="alternate"; type="text/markdown"`,
        '</llms.txt>; rel="describedby"; type="text/plain"',
        '</docs/>; rel="service-doc"; type="text/html"',
        '</sitemap-index.xml>; rel="sitemap"; type="application/xml"',
      ].join(', '),
    });
  },
};
