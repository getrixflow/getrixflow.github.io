// node worker/test.mjs: checks the Worker against a fake origin.
import assert from 'node:assert/strict';
import worker, { rank, twinOf, wantsMarkdown } from './index.js';

assert.equal(twinOf('/'), '/index.md');
assert.equal(twinOf('/docs/'), '/docs.md');
assert.equal(twinOf('/integrations/jira/'), '/integrations/jira.md');
assert.equal(twinOf('/og.png'), null);
assert.equal(twinOf('/.well-known/acme-challenge/x/'), null);
assert.equal(wantsMarkdown('text/markdown'), true);
assert.equal(wantsMarkdown('text/markdown, text/html;q=0.9'), true);
assert.equal(wantsMarkdown('text/html,application/xhtml+xml,*/*;q=0.8'), false);
assert.equal(wantsMarkdown('text/html, text/markdown;q=0.5'), false);
assert.equal(wantsMarkdown(''), false);

const idx = [
  { title: 'Docs: Install', url: 'https://getrixflow.com/docs/#install', text: 'Register the marketplace in Claude Code' },
  { title: 'Linear handovers in Claude Code', url: 'https://getrixflow.com/integrations/linear/', text: 'RixFlow reads your Linear issues' },
];
assert.equal(rank(idx, 'how do I install')[0].title, 'Docs: Install');
assert.equal(rank(idx, 'linear issues')[0].title, 'Linear handovers in Claude Code');
assert.deepEqual(rank(idx, 'the and'), []);

const pages = {
  '/search-index.json': [JSON.stringify(idx), 'application/json'], '/docs/': ['<html>docs</html>', 'text/html; charset=utf-8'], '/docs.md': ['# Docs', 'text/markdown'], '/x.png': ['png', 'image/png'] };
globalThis.fetch = async (input) => {
  const path = new URL(input instanceof Request ? input.url : input).pathname;
  const p = pages[path];
  return p ? new Response(p[0], { headers: { 'Content-Type': p[1] } }) : new Response('nope', { status: 404, headers: { 'Content-Type': 'text/html' } });
};
const get = (path, accept) => worker.fetch(new Request(`https://getrixflow.com${path}`, { headers: accept ? { Accept: accept } : {} }));

let r = await get('/docs/', 'text/markdown');
assert.equal(await r.text(), '# Docs');
assert.match(r.headers.get('Content-Type'), /^text\/markdown/);
assert.equal(r.headers.get('Vary'), 'Accept');

r = await get('/docs/', 'text/html');
assert.equal(await r.text(), '<html>docs</html>');
assert.match(r.headers.get('Link'), /<\/docs\.md>; rel="alternate"; type="text\/markdown"/);
assert.match(r.headers.get('Link'), /llms\.txt/);

r = await get('/missing/', 'text/markdown');
assert.equal(r.status, 404);

r = await get('/x.png', 'text/markdown');
assert.equal(await r.text(), 'png');
assert.equal(r.headers.get('Link'), null);
r = await get('/.well-known/search?q=install%20claude');
assert.match(r.headers.get('Content-Type'), /^text\/markdown/);
let body = await r.text();
assert.match(body, /^# Search results for: "install claude"/);
assert.match(body, /\[Docs: Install\]\(https:\/\/getrixflow\.com\/docs\/#install\)/);
r = await get('/.well-known/search?q=');
assert.equal(r.status, 400);
r = await get('/.well-known/search?q=zebra');
assert.match(await r.text(), /No results/);
console.log('worker ok');
