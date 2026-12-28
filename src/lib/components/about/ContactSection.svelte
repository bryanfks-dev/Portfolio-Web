<script lang="ts">
  import { AtIcon, Copy01Icon, Tick02Icon } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';
  import { onDestroy } from 'svelte';

  import { Button } from '#lib/components/ui/button';
  import { Card } from '#lib/components/ui/card';
  import { Input } from '#lib/components/ui/input';
  import { Textarea } from '#lib/components/ui/textarea';

  interface Props {
    title: string;
    description: string;
    email: string;
  }

  let { title, description, email }: Props = $props();

  let copied = $state(false);
  let submitted = $state(false);
  let senderName = $state('');
  let senderEmail = $state('');
  let details = $state('');
  let copyResetTimer: ReturnType<typeof setTimeout> | null = null;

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

  const handleSubmit = (event: SubmitEvent): void => {
    event.preventDefault();
    submitted = true;
    senderName = '';
    senderEmail = '';
    details = '';
  };

  const handleMouseMove = (event: MouseEvent): void => {
    const target = event.currentTarget;
    if (!(target instanceof HTMLElement)) return;
    const rect = target.getBoundingClientRect();
    target.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    target.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  onDestroy(() => {
    if (copyResetTimer) {
      clearTimeout(copyResetTimer);
    }
  });
</script>

<section
  id="contact"
  class="md:px-gutter-xl mx-auto w-full max-w-300 px-5 py-10 md:py-12 lg:py-16"
>
  <div class="gap-gutter-xl grid grid-cols-1 items-start lg:grid-cols-12">
    <div class="gap-gutter-md flex flex-col lg:col-span-5">
      <h2
        class="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface"
      >
        {title}
      </h2>
      <p
        class="font-body text-body-md text-light-on-surface-variant text-pretty"
      >
        {description}
      </p>

      <Card class="flex-row items-center justify-between gap-3 p-4">
        <div class="flex flex-col">
          <span class="font-label text-label-sm text-light-on-surface-variant">
            Direct email
          </span>
          <span class="text-mono-md text-light-on-surface font-mono">
            {email}
          </span>
        </div>

        <Button
          variant="ghost"
          size="icon-lg"
          onclick={copyEmail}
          aria-label="Copy email address"
          class="bg-light-surface-container hover:bg-light-surface-container-high hover:text-light-on-surface"
        >
          <HugeiconsIcon icon={copied ? Tick02Icon : Copy01Icon} size={18} />
        </Button>
      </Card>

      {#if copied}
        <span class="text-mono-sm text-light-secondary font-mono" role="status">
          Copied {email} to clipboard.
        </span>
      {/if}
    </div>

    <div class="lg:col-span-7">
      <Card onmousemove={handleMouseMove} class="hover-spotlight p-6">
        <form onsubmit={handleSubmit} class="flex flex-col gap-5">
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label class="flex flex-col gap-1.5">
              <span class="font-label text-label-lg text-light-on-surface">
                Your name
              </span>
              <Input
                type="text"
                required
                bind:value={senderName}
                placeholder="Elena Rostova"
              />
            </label>

            <label class="flex flex-col gap-1.5">
              <span class="font-label text-label-lg text-light-on-surface">
                Work email
              </span>
              <div class="relative flex items-center">
                <HugeiconsIcon
                  icon={AtIcon}
                  size={16}
                  className="text-light-on-surface-variant absolute left-3 pointer-events-none"
                />
                <Input
                  type="email"
                  required
                  bind:value={senderEmail}
                  placeholder="hiring@company.com"
                  inputmode="email"
                  class="pl-10"
                />
              </div>
            </label>
          </div>

          <label class="flex flex-col gap-1.5">
            <span class="font-label text-label-lg text-light-on-surface">
              Role or project details
            </span>
            <Textarea
              rows={4}
              required
              bind:value={details}
              placeholder="Tell me about the team, backend challenges, or timeline..."
            />
          </label>

          <div class="flex flex-wrap items-center justify-between gap-4 pt-3">
            <span class="text-mono-sm text-light-on-surface-variant font-mono">
              Replies typically within 24 hours
            </span>
            <Button type="submit">
              <span>Send inquiry</span>
            </Button>
          </div>

          {#if submitted}
            <div
              class="bg-light-secondary-container text-light-on-secondary-container font-body text-body-md rounded-sm p-3"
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
