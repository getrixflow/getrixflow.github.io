import { llmsFull, markdownResponse } from '../data/markdown';
export const GET = () => markdownResponse(llmsFull(), 'text/plain');
