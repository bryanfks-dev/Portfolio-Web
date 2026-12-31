import { error } from '@sveltejs/kit';

import type { RequestHandler } from './$types';

export const GET: RequestHandler = ({ params, url, locals }) => {
  const body = locals.container.services.llms.buildProjectDetail(
    url.origin,
    params.name,
  );
  if (!body) {
    error(404, `Project "${params.name}" not found`);
  }

  return new Response(body, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
