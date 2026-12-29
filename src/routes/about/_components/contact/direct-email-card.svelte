<script lang="ts">
  import { Copy01Icon, Tick02Icon } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';
  import { onDestroy } from 'svelte';

  import { Button } from '#lib/components/ui/button';
  import * as Card from '#lib/components/ui/card';

  interface Props {
    email: string;
  }

  let { email }: Props = $props();

  let copied = $state(false);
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

  onDestroy(() => {
    if (copyResetTimer) {
      clearTimeout(copyResetTimer);
    }
  });
</script>

<Card.Root
  class="filter-[drop-shadow(3px_3px_0px_rgba(var(--shadow-tint),0.10))] dark:filter-[drop-shadow(3px_3px_0px_rgba(var(--shadow-tint),0.18))] ease-state-change transition-transform duration-150 hover:rotate-0 md:-rotate-1"
  surfaceClass="border-primary/45 border-dashed p-4"
>
  <Card.Content class="flex items-center justify-between gap-3 px-0">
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
  </Card.Content>
</Card.Root>

{#if copied}
  <span class="text-mono-sm text-secondary font-mono" role="status">
    Copied {email} to clipboard.
  </span>
{/if}
