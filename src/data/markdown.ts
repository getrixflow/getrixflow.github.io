// Markdown versions of the pages, for agents and LLMs (served as /index.md, /terms.md, /llms.txt, /llms-full.txt).
import { docs, changelog, integrations, type Integration } from './docs';
import { blockMd } from './render';
import { agentFrontMatter } from './agents';
import { site, hero, film, note, chapters, plate, trackers, safety, plans, included, setup, faq, terms } from './site';

const abs = (path: string) => new URL(path, site.url).href;

export function homeMarkdown(): string {
  return [
    `# ${site.name}: ${site.role}`,
    '',
    `> ${hero.title}`,
    '',
    hero.lede,
    '',
    `- Start a 14-day free trial: ${site.buy}`,
    `- Pricing: ${abs('/#pricing')}`,
    `- Terms, license and privacy: ${abs('/terms/')}`,
    `- Support: ${site.email}`,
    '',
    `## Film: ${film.heading}`,
    '',
    `Video (${film.length}): ${abs(film.src)}`,
    '',
    ...film.story.map((x) => `- ${x}`),
    '',
    '## How a handover works',
    '',
    ...chapters.map((c) => `- **${c.heading}** (${c.time}, ${c.who}): ${c.text}`),
    '',
    `Example checkpoint for ${note.task} (${note.title}):`,
    '',
    ...note.fields.map((f) => `- ${f.key}: ${f.value}`),
    '',
    '## Features',
    '',
    ...plate.map((p) => `- **${p.name}**: ${p.text}`),
    `- Ticket trackers: ${trackers.join(', ')} (read-only).`,
    '',
    '## Security',
    '',
    ...safety.map((s) => `- ${s}`),
    '',
    '## Pricing (US dollars)',
    '',
    ...plans.map((p) => `- **${p.name}**: $${p.price} ${p.per}. ${p.note}`),
    '',
    'Every plan includes:',
    '',
    ...included.map((x) => `- ${x}`),
    '',
    'Payments, tax and invoices are handled by Polar as merchant of record.',
    '',
    '## Setup',
    '',
    ...setup.map((s, i) => `${i + 1}. **${s.step}**${s.text ? `: ${s.text}` : ''}${s.cmd ? `\n\n   \`\`\`\n${s.cmd.split('\n').map((l) => `   ${l}`).join('\n')}\n   \`\`\`` : ''}`),
    '',
    '## FAQ',
    '',
    ...faq.flatMap((f) => [`### ${f.q}`, '', f.a, '']),
  ].join('\n');
}

export function termsMarkdown(): string {
  return [
    `# ${terms.title}`,
    '',
    terms.lede,
    '',
    ...terms.sections.flatMap((s) => [`## ${s.h}`, '', ...s.p.flatMap((p) => [p, ''])]),
  ].join('\n');
}

export function llmsTxt(): string {
  return [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    'RixFlow is a paid Claude Code plugin, licensed per seat ($9 per seat per month or $90 per year, 14-day free trial). It has no server of its own: team notes live in a private git repository the team owns.',
    '',
    '## Pages',
    '',
    `- [Home](${abs('/index.md')}): what RixFlow does, how a handover works, features, security, pricing, setup and FAQ`,
    `- [Docs](${abs('/docs.md')}): install, setup, commands, the workflow file, security`,
    ...integrations.map((i) => `- [${i.title}](${abs(`/integrations/${i.slug}.md`)}): ${i.description}`),
    `- [Changelog](${abs('/changelog.md')}): every release`,
    `- [Terms, license and privacy](${abs('/terms.md')}): what a seat covers, license keys, trial, privacy, support`,
    '',
    '## Buy',
    '',
    `- [Start a 14-day free trial](${site.buy}): checkout by Polar, merchant of record`,
    '',
    '## Optional',
    '',
    `- [Full site as one Markdown file](${abs('/llms-full.txt')})`,
    `- Support email: ${site.email}`,
    '',
  ].join('\n');
}

export const docsMarkdown = (): string => [
  `# ${docs.title}`, '', docs.lede, '',
  ...docs.sections.flatMap((s) => [`## ${s.h}`, '', ...s.blocks.flatMap((b) => [blockMd(b), ''])]),
].join('\n');

export const changelogMarkdown = (): string => [
  `# ${changelog.title}`, '',
  ...changelog.releases.flatMap((r) => [`## ${r.v} (${r.date})`, '', ...r.items.map((x) => `- ${x}`), '']),
].join('\n');

export const integrationMarkdown = (i: Integration): string => [
  `# ${i.title}`, '', i.intro, '',
  `## Connecting ${i.name}`, '', i.connect, '',
  `## How ${i.name} maps to RixFlow`, '', ...i.maps.map((m) => `- ${m}`), '',
  '## Read only', '', i.readonly, '',
  `Every plan starts with 14 days free: ${site.buy}`, '',
].join('\n');

export const llmsFull = (): string => [
  homeMarkdown(), docsMarkdown(), ...integrations.map(integrationMarkdown), changelogMarkdown(), termsMarkdown(),
].join('\n---\n\n');

// Page twins (text/markdown) carry the agent front matter; llms.txt files (text/plain) do not.
export const markdownResponse = (body: string, type = 'text/markdown') =>
  new Response(type === 'text/markdown' ? agentFrontMatter + body : body, { headers: { 'Content-Type': `${type}; charset=utf-8` } });
