import { error } from '@sveltejs/kit';

import { findProjectByName } from '#lib/data/projects';

import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
  const project = findProjectByName(params.name);
  if (!project) {
    error(404, `Project "${params.name}" not found`);
  }

  return { project };
};
