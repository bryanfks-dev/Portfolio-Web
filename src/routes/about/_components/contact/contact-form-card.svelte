<script lang="ts">
  import { AtIcon } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';
  import { untrack } from 'svelte';
  import { superForm } from 'sveltekit-superforms';
  import { zod4Client } from 'sveltekit-superforms/adapters';

  import * as Alert from '#lib/components/ui/alert';
  import { Button } from '#lib/components/ui/button';
  import * as Card from '#lib/components/ui/card';
  import * as Field from '#lib/components/ui/field';
  import { Input } from '#lib/components/ui/input';
  import { TapeAccent } from '#lib/components/ui/tape-accent';
  import { Textarea } from '#lib/components/ui/textarea';

  import {
    contactSchema,
    type ContactSuperForm,
  } from '../../_schemas/contact-schema';

  interface Props {
    contactForm: ContactSuperForm;
  }

  let { contactForm }: Props = $props();

  const {
    form: formData,
    errors,
    message,
    submitting,
    enhance,
  } = superForm(
    untrack(() => contactForm),
    {
      validators: zod4Client(contactSchema),
      autoFocusOnError: false,
      scrollToError: 'off',
    },
  );
</script>

<Card.Root
  class="ease-surface-enter filter-[drop-shadow(5px_5px_0px_rgba(var(--shadow-tint),0.15))] transition-transform duration-240 hover:rotate-0 md:rotate-[0.5deg] dark:filter-[drop-shadow(5px_5px_0px_rgba(var(--shadow-tint),0.24))]"
  surfaceClass="p-6 pt-7"
>
  {#snippet accent()}
    <TapeAccent class="-top-2.5 left-8 z-20 h-4 w-16 -rotate-6" />
    <TapeAccent class="-top-2.5 right-8 z-20 h-4 w-16 rotate-6" />
  {/snippet}

  <Card.Content>
    <form method="POST" use:enhance>
      <Field.Group>
        {#if $message}
          <Alert.Root variant={$message.success ? 'default' : 'destructive'}>
            <Alert.Description>{$message.message}</Alert.Description>
          </Alert.Root>
        {/if}

        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field.Field data-invalid={!!$errors.senderName}>
            <Field.Label for="contact-name">Your name</Field.Label>
            <Input
              id="contact-name"
              name="senderName"
              type="text"
              autocomplete="name"
              bind:value={$formData.senderName}
              aria-invalid={!!$errors.senderName}
              disabled={$submitting}
              placeholder="Elena Rostova"
            />
            {#if $errors.senderName}
              <Field.Error>{$errors.senderName[0]}</Field.Error>
            {/if}
          </Field.Field>

          <Field.Field data-invalid={!!$errors.senderEmail}>
            <Field.Label for="contact-email">Work email</Field.Label>
            <div class="relative flex items-center">
              <HugeiconsIcon
                icon={AtIcon}
                size={16}
                class="text-on-surface-variant pointer-events-none absolute left-3"
              />
              <Input
                id="contact-email"
                name="senderEmail"
                type="email"
                autocomplete="email"
                inputmode="email"
                bind:value={$formData.senderEmail}
                aria-invalid={!!$errors.senderEmail}
                disabled={$submitting}
                placeholder="hiring@company.com"
                class="pl-10"
              />
            </div>
            {#if $errors.senderEmail}
              <Field.Error>{$errors.senderEmail[0]}</Field.Error>
            {/if}
          </Field.Field>
        </div>

        <Field.Field data-invalid={!!$errors.details}>
          <Field.Label for="contact-details">
            Role or project details
          </Field.Label>
          <Textarea
            id="contact-details"
            name="details"
            rows={4}
            bind:value={$formData.details}
            aria-invalid={!!$errors.details}
            disabled={$submitting}
            placeholder="Tell me about the team, backend challenges, or timeline..."
            class="min-h-30"
          />
          {#if $errors.details}
            <Field.Error>{$errors.details[0]}</Field.Error>
          {/if}
        </Field.Field>

        <div class="flex flex-wrap items-center justify-between gap-4 pt-3">
          <span class="text-mono-sm text-on-surface-variant font-mono">
            Replies typically within 24 hours
          </span>
          <Button
            type="submit"
            disabled={$submitting}
            class="ease-state-change -rotate-1 transition-all duration-150 hover:rotate-0"
          >
            {$submitting ? 'Sending...' : 'Send inquiry'}
          </Button>
        </div>
      </Field.Group>
    </form>
  </Card.Content>
</Card.Root>
