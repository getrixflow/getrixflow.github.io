// Inline text: `code` and [text](url), HTML-escaped. Shared by the doc pages.
import type { Block } from './docs';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const inline = (s: string): string =>
  esc(s)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a class="link" href="$2">$1</a>');

export function blockMd(b: Block): string {
  if ('p' in b) return b.p;
  if ('code' in b) return `\`\`\`${b.lang ?? ''}\n${b.code}\n\`\`\``;
  if ('list' in b) return b.list.map((x) => `- ${x}`).join('\n');
  const { head, rows } = b.table;
  return [`| ${head.join(' | ')} |`, `| ${head.map(() => '---').join(' | ')} |`, ...rows.map((r) => `| ${r.join(' | ')} |`)].join('\n');
}
