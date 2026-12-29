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
  class="ease-state-change filter-[drop-shadow(3px_3px_0px_rgba(var(--shadow-tint),0.10))] transition-transform duration-150 hover:rotate-0 md:-rotate-1 dark:filter-[drop-shadow(3px_3px_0px_rgba(var(--shadow-tint),0.18))]"
  surfaceClass="border-primary/45 border-dashed p-4"
>
  <Card.Content class="flex items-center justify-between gap-3">
    <div class="flex flex-col">
      <span class="font-label text-label-sm text-on-surface-variant">
        Direct email
      </span>
      <span class="text-mono-md text-on-surface font-mono">
        {email}
      </span>
    </div>

    <Button
      variant="ghost"
      size="icon-lg"
      onclick={copyEmail}
      aria-label={copied ? 'Copied email address' : 'Copy email address'}
      class="text-on-surface-variant hover:text-primary ease-state-change transition-colors duration-150 hover:bg-transparent"
    >
      {#if copied}
        <HugeiconsIcon icon={Tick02Icon} size={18} />
      {:else}
        <HugeiconsIcon icon={Copy01Icon} size={18} />
      {/if}
    </Button>
  </Card.Content>
</Card.Root>
