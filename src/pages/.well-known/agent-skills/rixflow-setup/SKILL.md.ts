import { setupSkill } from '../../../../data/agents';
export const GET = () => new Response(setupSkill(), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
