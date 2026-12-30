<script lang="ts">
  import { HighlightedText } from '#lib/components/ui/highlighted-text';
  import type { AboutFactItem } from '#lib/types/about';
  import { cn } from '#lib/utils';

  interface Props {
    fact: AboutFactItem;
  }

  let { fact }: Props = $props();
</script>

<div
  class={cn(
    'flex items-center justify-between gap-2',
    fact.highlight &&
      'border-outline-variant/60 dark:border-outline/25 border-t border-dashed pt-1',
  )}
>
  <span class="font-label text-label-sm text-outline">
    {fact.label}
  </span>
  {#if fact.highlight}
    <HighlightedText
      variant="marker"
      class="text-mono-sm text-primary font-mono"
    >
      {fact.value}
    </HighlightedText>
  {:else}
    <span
      class={cn(
        'font-mono text-mono-sm text-on-surface',
        fact.tabular && 'tabular-nums',
      )}
    >
      {fact.value}
    </span>
  {/if}
</div>
