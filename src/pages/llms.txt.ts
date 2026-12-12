import { llmsTxt, markdownResponse } from '../data/markdown';
export const GET = () => markdownResponse(llmsTxt(), 'text/plain');
