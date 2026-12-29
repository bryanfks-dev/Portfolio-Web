import { ContactService } from '#lib/server/services/contact-service';

import type { ServerGateways, ServerServices } from './types';

export const createServerServices = (
  gateways: ServerGateways,
  overrides: Partial<ServerServices> = {},
): ServerServices => ({
  contact: overrides.contact ?? new ContactService(gateways.mail),
});
