import { searchIndex } from '../data/agents';
// Read by the Cloudflare Worker that answers /.well-known/search.
export const GET = () => new Response(JSON.stringify(searchIndex()), { headers: { 'Content-Type': 'application/json' } });
