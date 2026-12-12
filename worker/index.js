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

export default {
  async fetch(request) {
    const url = new URL(request.url);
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
