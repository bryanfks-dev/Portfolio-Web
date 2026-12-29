<script lang="ts">
  import { AtIcon } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';
  import { z } from 'zod';

  import { Button } from '#lib/components/ui/button';
  import * as Card from '#lib/components/ui/card';
  import { Input } from '#lib/components/ui/input';
  import { TapeAccent } from '#lib/components/ui/tape-accent';
  import { Textarea } from '#lib/components/ui/textarea';
  import { cn } from '#lib/utils';

  import { contactSchema } from '../../_schemas/contact';
  import type { ContactField, FieldErrors } from '../../_schemas/contact';

  let submitted = $state(false);
  let senderName = $state('');
  let senderEmail = $state('');
  let details = $state('');
  let errors = $state<FieldErrors>({});

  const clearFieldError = (field: ContactField): void => {
    if (!errors[field]) {
      return;
    }
    const { [field]: _, ...rest } = errors;
    errors = rest;
  };

  const handleSubmit = (event: SubmitEvent): void => {
    event.preventDefault();
    submitted = false;

    const result = contactSchema.safeParse({
      senderName,
      senderEmail,
      details,
    });

    if (!result.success) {
      const { fieldErrors } = z.flattenError(result.error);
      errors = {
        senderName: fieldErrors.senderName?.[0],
        senderEmail: fieldErrors.senderEmail?.[0],
        details: fieldErrors.details?.[0],
      };
      return;
    }

    errors = {};
    submitted = true;
    senderName = '';
    senderEmail = '';
    details = '';
  };
</script>

<Card.Root
  class="filter-[drop-shadow(5px_5px_0px_rgba(var(--shadow-tint),0.15))] dark:filter-[drop-shadow(5px_5px_0px_rgba(var(--shadow-tint),0.24))] ease-surface-enter transition-transform duration-240 hover:rotate-0 md:rotate-[0.5deg]"
  surfaceClass="p-6 pt-7"
>
  {#snippet accent()}
    <TapeAccent class="-top-2.5 left-8 z-20 h-4 w-16 -rotate-6" />
    <TapeAccent class="-top-2.5 right-8 z-20 h-4 w-16 rotate-6" />
  {/snippet}

  <Card.Content>
    <form onsubmit={handleSubmit} novalidate class="flex flex-col gap-5">
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label class="flex flex-col gap-1.5">
          <span class="font-label text-label-lg text-on-surface">
            Your name
          </span>
          <Input
            type="text"
            bind:value={senderName}
            oninput={() => clearFieldError('senderName')}
            aria-invalid={Boolean(errors.senderName)}
            aria-describedby={errors.senderName
              ? 'contact-name-error'
              : undefined}
            placeholder="Elena Rostova"
            class={cn(
              'ease-state-change transition-colors duration-150',
              errors.senderName &&
                'border-error focus:border-error focus:ring-error',
            )}
          />
          {#if errors.senderName}
            <p
              id="contact-name-error"
              class="font-label text-label-sm text-error"
              role="alert"
            >
              {errors.senderName}
            </p>
          {/if}
        </label>

        <label class="flex flex-col gap-1.5">
          <span class="font-label text-label-lg text-on-surface">
            Work email
          </span>
          <div class="relative flex items-center">
            <HugeiconsIcon
              icon={AtIcon}
              size={16}
              class="text-on-surface-variant pointer-events-none absolute left-3"
            />
            <Input
              type="email"
              bind:value={senderEmail}
              oninput={() => clearFieldError('senderEmail')}
              aria-invalid={Boolean(errors.senderEmail)}
              aria-describedby={errors.senderEmail
                ? 'contact-email-error'
                : undefined}
              placeholder="hiring@company.com"
              inputmode="email"
              class={cn(
                'ease-state-change pl-10 transition-colors duration-150',
                errors.senderEmail &&
                  'border-error focus:border-error focus:ring-error',
              )}
            />
          </div>
          {#if errors.senderEmail}
            <p
              id="contact-email-error"
              class="font-label text-label-sm text-error"
              role="alert"
            >
              {errors.senderEmail}
            </p>
          {/if}
        </label>
      </div>

      <label class="flex flex-col gap-1.5">
        <span class="font-label text-label-lg text-on-surface">
          Role or project details
        </span>
        <Textarea
          rows={4}
          bind:value={details}
          oninput={() => clearFieldError('details')}
          aria-invalid={Boolean(errors.details)}
          aria-describedby={errors.details
            ? 'contact-details-error'
            : undefined}
          placeholder="Tell me about the team, backend challenges, or timeline..."
          class={cn(
            'ease-state-change min-h-30 transition-colors duration-150',
            errors.details &&
              'border-error focus:border-error focus:ring-error',
          )}
        />
        {#if errors.details}
          <p
            id="contact-details-error"
            class="font-label text-label-sm text-error"
            role="alert"
          >
            {errors.details}
          </p>
        {/if}
      </label>

      <div class="flex flex-wrap items-center justify-between gap-4 pt-3">
        <span class="text-mono-sm text-on-surface-variant font-mono">
          Replies typically within 24 hours
        </span>
        <Button
          type="submit"
          class="ease-state-change -rotate-1 transition-all duration-150 hover:rotate-0"
        >
          <span>Send inquiry</span>
        </Button>
      </div>

      {#if submitted}
        <div
          class="bg-secondary-container text-on-secondary-container font-body text-body-md rounded-sm p-3"
          role="status"
        >
          Thanks for reaching out—your inquiry has been logged and I will reply
          within 24 hours.
        </div>
      {/if}
    </form>
  </Card.Content>
</Card.Root>
