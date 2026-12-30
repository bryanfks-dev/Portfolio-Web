<script lang="ts">
  import { Copy01Icon, Tick02Icon } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';
  import { onDestroy } from 'svelte';

  import { Button } from '#lib/components/ui/button';
  import * as Card from '#lib/components/ui/card';
  import { ABOUT_CONTENT } from '#lib/data/about';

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
  class="ease-state-change transition-all duration-150 hover:rotate-0 md:-rotate-1"
  surfaceClass="border-primary/45 border-dashed p-4"
>
  <Card.Content class="flex items-center justify-between gap-3">
    <div class="flex flex-col">
      <span class="font-label text-label-sm text-on-surface-variant">
        {ABOUT_CONTENT.directEmailLabel}
      </span>
      <span class="text-mono-md text-on-surface font-mono">
        {email}
      </span>
    </div>

    <Button
      variant="ghost"
      size="icon-lg"
      onclick={copyEmail}
      aria-label={copied
        ? ABOUT_CONTENT.copiedEmailLabel
        : ABOUT_CONTENT.copyEmailLabel}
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
