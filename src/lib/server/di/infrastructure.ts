import { MAIL_APP_PASSWORD, MAIL_USER } from '$app/env/private';

import { MailTransporter } from '#lib/server/infrastructure/mail-transporter';

export interface ServerInfrastructure {
  readonly mailTransporter: MailTransporter;
}

export const createServerInfrastructure = (
  overrides: Partial<ServerInfrastructure> = {},
): ServerInfrastructure => ({
  mailTransporter:
    overrides.mailTransporter ??
    new MailTransporter({
      user: MAIL_USER,
      pass: MAIL_APP_PASSWORD,
    }),
});
