import type { Handle } from '@sveltejs/kit/hooks';

import { ServerContainer } from '#lib/server/di';

export const handle: Handle = async ({ event, resolve }) => {
  event.locals.container = ServerContainer.getInstance();
  return resolve(event);
};
