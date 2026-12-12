import { changelogMarkdown, markdownResponse } from '../data/markdown';
export const GET = () => markdownResponse(changelogMarkdown());
