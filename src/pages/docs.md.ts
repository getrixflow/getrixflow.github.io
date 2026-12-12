import { markdownResponse } from '../data/markdown';
import { docsMarkdown } from '../data/markdown';
export const GET = () => markdownResponse(docsMarkdown());
