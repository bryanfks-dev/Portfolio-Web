import type { MailGateway } from '#lib/server/gateways/mail-gateway';
import type { MailTransporter } from '#lib/server/infrastructure/mail-transporter';
import type { ContactService } from '#lib/server/services/contact-service';

export interface ServerInfrastructure {
  readonly mailTransporter: MailTransporter;
}

export interface ServerGateways {
  readonly mail: MailGateway;
}

export interface ServerServices {
  readonly contact: ContactService;
}

export interface ServerContainerOverrides {
  readonly infrastructure?: Partial<ServerInfrastructure>;
  readonly gateways?: Partial<ServerGateways>;
  readonly services?: Partial<ServerServices>;
}
