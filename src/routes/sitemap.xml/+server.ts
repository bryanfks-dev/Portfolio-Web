import * as sitemap from 'super-sitemap/sveltekit';

import type { RequestHandler } from './$types';

export const prerender = true;

export const GET: RequestHandler = async ({ url, locals }) => {
  const projectSlugs = locals.container.services.project
    .list()
    .map((project) => project.slug);

  return await sitemap.response({
    origin: url.origin,
    paramValues: {
      '/projects/[name]': projectSlugs,
    },
    sort: 'alpha',
  });
};
