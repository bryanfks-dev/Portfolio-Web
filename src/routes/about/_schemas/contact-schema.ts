import type { SuperValidated } from 'sveltekit-superforms';
import { z } from 'zod';

import type { WebResponse } from '#lib/types';

export const contactSchema = z.object({
  senderName: z
    .string()
    .trim()
    .min(1, 'Please enter your name.')
    .max(100, 'Name must be 100 characters or fewer.'),
  senderEmail: z
    .string()
    .trim()
    .min(1, 'Please enter your email address.')
    .pipe(z.email('Please enter a valid email address.')),
  details: z
    .string()
    .trim()
    .min(10, 'Please share at least 10 characters about your role or project.')
    .max(2000, 'Details must be 2000 characters or fewer.'),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export type ContactSuperForm = SuperValidated<ContactFormValues, WebResponse>;
