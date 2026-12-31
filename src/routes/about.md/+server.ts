import type { RequestHandler } from './$types';

export const GET: RequestHandler = ({ url, locals }) => {
  const body = locals.container.services.llms.buildAbout(url.origin);

  return new Response(body, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
