<script lang="ts">
  import { AtIcon, Copy01Icon, Tick02Icon } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';
  import { onDestroy } from 'svelte';
  import { z } from 'zod';

  import { Button } from '#lib/components/ui/button';
  import { Card } from '#lib/components/ui/card';
  import { Input } from '#lib/components/ui/input';
  import { TapeAccent } from '#lib/components/ui/tape-accent';
  import { Textarea } from '#lib/components/ui/textarea';
  import { UnderlinedText } from '#lib/components/ui/underlined-text';
  import { cn } from '#lib/utils';

  interface Props {
    title: string;
    description: string;
    email: string;
  }

  let { title, description, email }: Props = $props();

  const contactSchema = z.object({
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

  type ContactField = keyof z.infer<typeof contactSchema>;
  type FieldErrors = Partial<Record<ContactField, string>>;

  let copied = $state(false);
  let submitted = $state(false);
  let senderName = $state('');
  let senderEmail = $state('');
  let details = $state('');
  let errors = $state<FieldErrors>({});
  let copyResetTimer: ReturnType<typeof setTimeout> | null = null;

  const titleParts = $derived.by(() => {
    const marker = 'touch';
    const index = title.indexOf(marker);
    if (index === -1) {
      return { before: title, underlined: '', after: '' };
    }
    return {
      before: title.slice(0, index),
      underlined: marker,
      after: title.slice(index + marker.length),
    };
  });

  const copyEmail = (): void => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(email).catch(() => {});
    }
    copied = true;
    if (copyResetTimer) {
      clearTimeout(copyResetTimer);
    }
    copyResetTimer = setTimeout(() => {
      copied = false;
    }, 2000);
  };

  const clearFieldError = (field: ContactField): void => {
    if (!errors[field]) return;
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

  onDestroy(() => {
    if (copyResetTimer) {
      clearTimeout(copyResetTimer);
    }
  });
</script>

<section
  id="contact"
  class="md:px-gutter-xl max-w-page mx-auto w-full px-5 py-12 lg:py-16"
>
  <div class="gap-gutter-xl grid grid-cols-1 items-start lg:grid-cols-12">
    <div class="gap-gutter-md flex flex-col lg:col-span-5">
      <h2
        class="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface"
      >
        {titleParts.before}{#if titleParts.underlined}
          <UnderlinedText>{titleParts.underlined}</UnderlinedText>
        {/if}{titleParts.after}
      </h2>
      <p
        class="font-body text-body-md text-on-surface-variant text-pretty"
      >
        {description}
      </p>

      <Card
        class="[filter:drop-shadow(3px_3px_0px_rgba(var(--shadow-tint),0.10))] dark:[filter:drop-shadow(3px_3px_0px_rgba(var(--shadow-tint),0.18))] ease-state-change transition-transform duration-150 hover:rotate-0 md:-rotate-1"
        surfaceClass="border-primary/45 flex-row items-center justify-between gap-3 border-dashed p-4"
      >
        <div class="flex flex-col">
          <span class="font-label text-label-sm text-on-surface-variant">
            Direct email
          </span>
          <span class="text-mono-md text-on-surface font-mono">
            {email}
          </span>
        </div>

        <Button
          variant="soft"
          size="icon-lg"
          onclick={copyEmail}
          aria-label="Copy email address"
          class="bg-on-primary-container/30 border-on-surface/15 text-primary dark:bg-primary/15 dark:border-primary/35 shadow-none hover:bg-primary hover:text-on-primary"
        >
          <HugeiconsIcon icon={copied ? Tick02Icon : Copy01Icon} size={18} />
        </Button>
      </Card>

      {#if copied}
        <span class="text-mono-sm text-secondary font-mono" role="status">
          Copied {email} to clipboard.
        </span>
      {/if}
    </div>

    <div class="lg:col-span-7">
      <Card
        class="[filter:drop-shadow(5px_5px_0px_rgba(var(--shadow-tint),0.15))] dark:[filter:drop-shadow(5px_5px_0px_rgba(var(--shadow-tint),0.24))] ease-surface-enter transition-transform duration-240 hover:rotate-0 md:rotate-[0.5deg]"
        surfaceClass="p-6 pt-7"
      >
        {#snippet accent()}
          <TapeAccent class="-top-2.5 left-8 z-20 h-4 w-16 -rotate-6" />
          <TapeAccent class="-top-2.5 right-8 z-20 h-4 w-16 rotate-6" />
        {/snippet}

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
                class={errors.senderName
                  ? 'border-error focus:border-error focus:ring-error'
                  : undefined}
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
                    'pl-10',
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
              class={errors.details
                ? 'border-error focus:border-error focus:ring-error'
                : undefined}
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
            <Button type="submit" class="-rotate-1 hover:rotate-0">
              <span>Send inquiry</span>
            </Button>
          </div>

          {#if submitted}
            <div
              class="bg-secondary-container text-on-secondary-container font-body text-body-md rounded-sm p-3"
              role="status"
            >
              Thanks for reaching out—your inquiry has been logged and I will
              reply within 24 hours.
            </div>
          {/if}
        </form>
      </Card>
    </div>
  </div>
</section>
