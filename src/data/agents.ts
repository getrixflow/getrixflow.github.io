// Agent-facing content: the setup skill, its discovery index and the search index.
import { createHash } from 'node:crypto';
import { docs, changelog, integrations } from './docs';
import { blockMd } from './render';
import { site, plate, plans, included, safety, faq, terms } from './site';

const abs = (path: string) => new URL(path, site.url).href;

export const SEARCH_ENDPOINT = `${site.url}/.well-known/search?q={query}`;
export const SEARCH_INSTRUCTIONS = 'Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.';
export const SEARCH_DOCS = 'https://developers.cloudflare.com/ai-search/how-to/search-for-agents/';

// YAML front matter advertising the search endpoint, for the Markdown twins of pages.
export const agentFrontMatter = [
  '---',
  'agent:',
  `  instructions: "${SEARCH_INSTRUCTIONS}"`,
  `  endpoint: "${SEARCH_ENDPOINT}"`,
  '  method: "GET"',
  `  documentation: "${SEARCH_DOCS}"`,
  '---',
  '',
].join('\n');

const sectionMd = (id: string) => docs.sections.find((s) => s.id === id)!.blocks.map(blockMd).join('\n\n');

export function setupSkill(): string {
  return [
    '---',
    'name: rixflow-setup',
    'description: Help a user try, buy, install and set up RixFlow, the Claude Code plugin for team handovers. Use when someone asks how to get RixFlow, install it in Claude Code, enter a license key, or join or create a team hub.',
    '---',
    '',
    '# Set up RixFlow',
    '',
    'RixFlow is a paid Claude Code plugin for teams: pause a task, hand it over, and a teammate\'s Claude picks it up with the full context. It works with Asana, Jira and Linear (read only). Docs: ' + abs('/docs/'),
    '',
    '## 1. Get a seat',
    '',
    `Plans are $${plans[0].price} per seat per month or $${plans[1].price} per seat per year, and both start with a 14-day free trial (a card is required; cancel before it ends to pay nothing). Checkout: ${site.buy}`,
    '',
    'Each seat holder receives a license key (works on up to 3 machines) and a GitHub invitation to the private RixFlow repository. They must accept the invitation before installing.',
    '',
    '## 2. Install in Claude Code',
    '',
    sectionMd('install'),
    '',
    '## 3. Run the setup',
    '',
    sectionMd('setup'),
    '',
    'The setup command must run in the user\'s own terminal: it asks questions and reads the license key and the ticket token as hidden input. Never run it for them, and never ask them to paste a key or token into the chat.',
    '',
    '## 4. Join or create a team',
    '',
    sectionMd('join'),
    '',
    sectionMd('create'),
    '',
    '## If something fails',
    '',
    '- A RixFlow tool answers `LICENSE_REQUIRED`: the license key is missing or the subscription ended. The message names the command to enter a key.',
    '- `/plugin marketplace add` fails: the GitHub invitation was not accepted yet, or `git` cannot reach private GitHub repositories.',
    `- Anything else: ${site.email}`,
    '',
  ].join('\n');
}

export const sha256 = (text: string) => `sha256:${createHash('sha256').update(text, 'utf8').digest('hex')}`;

export function skillsIndex() {
  return {
    $schema: 'https://schemas.agentskills.io/discovery/0.2.0/schema.json',
    skills: [{
      name: 'rixflow-setup',
      type: 'skill-md',
      description: 'Help a user try, buy, install and set up RixFlow, the Claude Code plugin for team handovers.',
      url: abs('/.well-known/agent-skills/rixflow-setup/SKILL.md'),
      digest: sha256(setupSkill()),
    }],
  };
}

export interface SearchEntry { title: string; url: string; text: string }

export function searchIndex(): SearchEntry[] {
  return [
    ...docs.sections.map((s) => ({ title: `Docs: ${s.h}`, url: abs(`/docs/#${s.id}`), text: s.blocks.map(blockMd).join('\n\n') })),
    ...integrations.map((i) => ({
      title: i.title, url: abs(`/integrations/${i.slug}/`),
      text: [i.intro, i.connect, ...i.maps.map((m) => `- ${m}`), i.readonly].join('\n\n'),
    })),
    ...plate.map((p) => ({ title: `Feature: ${p.name}`, url: abs('/'), text: p.text })),
    { title: 'Security', url: abs('/'), text: safety.map((s) => `- ${s}`).join('\n') },
    {
      title: 'Pricing and trial', url: abs('/#pricing'),
      text: [...plans.map((p) => `- ${p.name}: $${p.price} ${p.per}. ${p.note}`), '', 'Every plan includes:', ...included.map((x) => `- ${x}`), '', `Checkout: ${site.buy}`].join('\n'),
    },
    ...faq.map((f) => ({ title: `FAQ: ${f.q}`, url: abs('/'), text: f.a })),
    ...changelog.releases.map((r) => ({ title: `Changelog: ${r.v} (${r.date})`, url: abs(`/changelog/#v${r.v}`), text: r.items.map((x) => `- ${x}`).join('\n') })),
    ...terms.sections.map((s) => ({ title: `Terms: ${s.h}`, url: abs(`/terms/#${s.id}`), text: s.p.join('\n\n') })),
  ];
}
