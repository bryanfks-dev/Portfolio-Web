import nodemailer from 'nodemailer';
import type { SentMessageInfo, Transporter } from 'nodemailer';

export interface MailTransporterConfig {
  readonly user: string;
  readonly pass: string;
}

export class MailTransporter {
  private cachedTransporter: Transporter<SentMessageInfo> | null = null;
  private cachedCredentialsKey = '';

  constructor(private readonly config: MailTransporterConfig) {}

  private getValidatedConfig(): MailTransporterConfig {
    const user = this.config.user.trim();
    const pass = this.config.pass.trim();

    if (!user || !pass) {
      throw new Error(
        'Missing MAIL_USER or MAIL_APP_PASSWORD environment variables.',
      );
    }

    return { user, pass };
  }

  getSenderAddress(): string {
    return this.getValidatedConfig().user;
  }

  getTransporter(): Transporter<SentMessageInfo> {
    const { user, pass } = this.getValidatedConfig();
    const credentialsKey = `${user}:${pass}`;

    if (this.cachedTransporter && this.cachedCredentialsKey === credentialsKey) {
      return this.cachedTransporter;
    }

    this.cachedTransporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user,
        pass,
      },
    });
    this.cachedCredentialsKey = credentialsKey;

    return this.cachedTransporter;
  }
}
