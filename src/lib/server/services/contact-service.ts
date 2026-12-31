import type MailGateway from '#lib/server/gateways/mail-gateway';
import type { SendEmailResult } from '#lib/server/gateways/mail-gateway';

export interface ContactInquiryInput {
  readonly senderName: string;
  readonly senderEmail: string;
  readonly details: string;
}

export default class ContactService {
  constructor(private readonly mailGateway: MailGateway) {}

  async submitInquiry(input: ContactInquiryInput): Promise<SendEmailResult> {
    const senderName = input.senderName.trim();
    const senderEmail = input.senderEmail.trim();
    const details = input.details.trim();

    if (!senderName || !senderEmail || !details) {
      throw new Error('Sender name, email, and inquiry details are required.');
    }

    return this.mailGateway.sendEmail({
      subject: `Portfolio inquiry from ${senderName}`,
      replyTo: senderEmail,
      text: [
        `Name: ${senderName}`,
        `Email: ${senderEmail}`,
        '',
        'Details:',
        details,
      ].join('\n'),
    });
  }
}
