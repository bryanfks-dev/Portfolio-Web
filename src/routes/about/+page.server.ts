import { fail } from '@sveltejs/kit';
import { message, superValidate } from 'sveltekit-superforms';
import { zod4 } from 'sveltekit-superforms/adapters';

import { ALL_PROJECTS } from '#lib/data/projects';
import type { WebResponse } from '#lib/types';

import type { Actions, PageServerLoad } from './$types';
import { contactSchema } from './_schemas/contact-schema';

export const load: PageServerLoad = async ({ url }) => {
  const projectSlug = url.searchParams.get('project')?.trim().toLowerCase();
  const project = projectSlug
    ? ALL_PROJECTS.find((item) => item.slug.toLowerCase() === projectSlug)
    : undefined;

  const details = project
    ? `Hi Bryan, I'd like to discuss your ${project.title} project.\n\n`
    : undefined;

  const form = await superValidate(
    details ? { details } : undefined,
    zod4(contactSchema),
    { errors: false },
  );

  return { form };
};

export const actions = {
  default: async ({ request, locals }) => {
    const form = await superValidate(request, zod4(contactSchema));

    if (!form.valid) {
      return fail(400, { form });
    }

    try {
      await locals.container.services.contact.submitInquiry(form.data);
      return message(form, {
        success: true,
        message:
          'Thanks for reaching out—your inquiry has been logged and I will reply within 24 hours.',
      } satisfies WebResponse);
    } catch {
      return message(
        form,
        {
          success: false,
          message:
            'Unable to send your inquiry right now. Please try emailing directly.',
        } satisfies WebResponse,
        { status: 500 },
      );
    }
  },
} satisfies Actions;
