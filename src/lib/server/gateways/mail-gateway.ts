import type { MailTransporter } from '#lib/server/infrastructure/mail-transporter';

export interface SendEmailOptions {
  readonly to?: string | readonly string[];
  readonly subject: string;
  readonly text?: string;
  readonly html?: string;
  readonly replyTo?: string;
  readonly from?: string;
}

export interface SendEmailResult {
  readonly messageId: string;
  readonly accepted: readonly string[];
  readonly rejected: readonly string[];
}

/**
 * Mail gateway adapting MailTransporter operations to domain types.
 */
export class MailGateway {
  constructor(private readonly mailTransporter: MailTransporter) {}

  private normalizeRecipients(
    recipients: string | readonly string[] | undefined,
    fallback: string,
  ): string | string[] {
    if (!recipients) {
      return fallback;
    }

    if (typeof recipients === 'string') {
      const trimmed = recipients.trim();
      return trimmed || fallback;
    }

    const list = recipients.map((item) => item.trim()).filter(Boolean);
    return list.length > 0 ? list : fallback;
  }

  async sendEmail(options: SendEmailOptions): Promise<SendEmailResult> {
    const subject = options.subject.trim();
    if (!subject) {
      throw new Error('Email subject must not be empty.');
    }

    if (!options.text && !options.html) {
      throw new Error('Either text or html content must be provided.');
    }

    const senderAddress = this.mailTransporter.getSenderAddress();
    const transporter = this.mailTransporter.getTransporter();

    const info = await transporter.sendMail({
      from: options.from?.trim() || senderAddress,
      to: this.normalizeRecipients(options.to, senderAddress),
      replyTo: options.replyTo?.trim() || undefined,
      subject,
      text: options.text,
      html: options.html,
    });

    return {
      messageId: info.messageId,
      accepted: (info.accepted ?? []).map(String),
      rejected: (info.rejected ?? []).map(String),
    };
  }
}
