# getrixflow.com

The RixFlow website. Astro, static. All copy lives in `src/data/site.ts`; design notes in `DESIGN.md`.

- `npm run dev`: local server
- `npm run build`: builds to `dist/`
- Pushing to `main` deploys to GitHub Pages at getrixflow.com (`.github/workflows/deploy.yml`).

## Cloudflare Worker

`worker/` runs in front of GitHub Pages: it answers `Accept: text/markdown` with the page's Markdown twin and adds `Link` headers. Test: `node worker/test.mjs`. Deploy: `cd worker && npx wrangler deploy` (needs the getrixflow.com DNS records proxied).
