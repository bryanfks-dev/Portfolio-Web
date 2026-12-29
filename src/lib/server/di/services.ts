import { ContactService } from '#lib/server/services/contact-service';

import type { ServerGateways } from './gateways';

export interface ServerServices {
  readonly contact: ContactService;
}

export const createServerServices = (
  gateways: ServerGateways,
  overrides: Partial<ServerServices> = {},
): ServerServices => ({
  contact: overrides.contact ?? new ContactService(gateways.mail),
});
