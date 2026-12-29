import { MailGateway } from '#lib/server/gateways/mail-gateway';
import type { ServerInfrastructure } from './infrastructure';

export interface ServerGateways {
  readonly mail: MailGateway;
}

export const createServerGateways = (
  infrastructure: ServerInfrastructure,
  overrides: Partial<ServerGateways> = {},
): ServerGateways => ({
  mail: overrides.mail ?? new MailGateway(infrastructure.mailTransporter),
});
