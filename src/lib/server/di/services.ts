import { ContactService, ProjectService } from '#lib/server/services';

import type { ServerGateways } from './gateways';

export interface ServerServices {
  readonly contact: ContactService;
  readonly project: ProjectService;
}

export const createServerServices = (
  gateways: ServerGateways,
  overrides: Partial<ServerServices> = {},
): ServerServices => ({
  contact: overrides.contact ?? new ContactService(gateways.mail),
  project: overrides.project ?? new ProjectService(),
});
