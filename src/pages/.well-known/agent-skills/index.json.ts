import { skillsIndex } from '../../../data/agents';
export const GET = () => new Response(JSON.stringify(skillsIndex(), null, 2), { headers: { 'Content-Type': 'application/json' } });
