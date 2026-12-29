import { defineEnvVars } from '@sveltejs/kit/env';
import { z } from 'zod';

export const variables = defineEnvVars({
  MAIL_USER: {
    schema: z.string().default(''),
  },
  MAIL_APP_PASSWORD: {
    schema: z.string().default(''),
  },
});
