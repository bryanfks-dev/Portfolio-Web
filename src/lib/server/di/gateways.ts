import { MailGateway } from '#lib/server/gateways/mail-gateway';

import type { ServerGateways, ServerInfrastructure } from './types';

export const createServerGateways = (
  infrastructure: ServerInfrastructure,
  overrides: Partial<ServerGateways> = {},
): ServerGateways => ({
  mail: overrides.mail ?? new MailGateway(infrastructure.mailTransporter),
});
