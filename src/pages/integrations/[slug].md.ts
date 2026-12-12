import { integrations } from '../../data/docs';
import { integrationMarkdown, markdownResponse } from '../../data/markdown';

export const getStaticPaths = () => integrations.map((i) => ({ params: { slug: i.slug } }));
export const GET = ({ params }: { params: { slug: string } }) =>
  markdownResponse(integrationMarkdown(integrations.find((i) => i.slug === params.slug)!));
