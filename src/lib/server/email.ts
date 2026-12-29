import { MAIL_APP_PASSWORD, MAIL_USER } from '$app/env/private';
import nodemailer from 'nodemailer';
import type { SentMessageInfo, Transporter } from 'nodemailer';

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

interface MailCredentials {
  readonly user: string;
  readonly pass: string;
}

let cachedTransporter: Transporter<SentMessageInfo> | null = null;
let cachedCredentialsKey = '';

const getMailCredentials = (): MailCredentials => {
  const user = MAIL_USER.trim();
  const pass = MAIL_APP_PASSWORD.trim();

  if (!user || !pass) {
    throw new Error(
      'Missing MAIL_USER or MAIL_APP_PASSWORD environment variables.',
    );
  }

  return { user, pass };
};

/**
 * Returns a cached Nodemailer transporter, recreating it if credentials change.
 */
const getTransporter = (
  credentials: MailCredentials,
): Transporter<SentMessageInfo> => {
  const credentialsKey = `${credentials.user}:${credentials.pass}`;
  if (cachedTransporter && cachedCredentialsKey === credentialsKey) {
    return cachedTransporter;
  }

  cachedTransporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: credentials.user,
      pass: credentials.pass,
    },
  });
  cachedCredentialsKey = credentialsKey;

  return cachedTransporter;
};

const normalizeRecipients = (
  recipients: string | readonly string[] | undefined,
  fallback: string,
): string | string[] => {
  if (!recipients) {
    return fallback;
  }

  if (typeof recipients === 'string') {
    const trimmed = recipients.trim();
    return trimmed || fallback;
  }

  const list = recipients.map((item) => item.trim()).filter(Boolean);
  return list.length > 0 ? list : fallback;
};

/**
 * Sends an email via Nodemailer using the configured server mail credentials.
 */
export const sendEmail = async (
  options: SendEmailOptions,
): Promise<SendEmailResult> => {
  const subject = options.subject.trim();
  if (!subject) {
    throw new Error('Email subject must not be empty.');
  }

  if (!options.text && !options.html) {
    throw new Error('Either text or html content must be provided.');
  }

  const credentials = getMailCredentials();
  const transporter = getTransporter(credentials);

  const info = await transporter.sendMail({
    from: options.from?.trim() || credentials.user,
    to: normalizeRecipients(options.to, credentials.user),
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
};
