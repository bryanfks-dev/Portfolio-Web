import { error } from '@sveltejs/kit';

import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params, locals }) => {
  const project = locals.container.services.project.find(params.name);
  if (!project) {
    error(404, `Project "${params.name}" not found`);
  }

  return { project };
};
