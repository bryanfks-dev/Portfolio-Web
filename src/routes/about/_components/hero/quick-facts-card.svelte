<script lang="ts">
  import * as Card from '#lib/components/ui/card';
  import { HighlightedText } from '#lib/components/ui/highlighted-text';
  import { TapeAccent } from '#lib/components/ui/tape-accent';
  import type { AboutFactItem } from '#lib/types/about';
  import { cn } from '#lib/utils';

  interface Props {
    facts: readonly AboutFactItem[];
  }

  let { facts }: Props = $props();
</script>

<Card.Root
  class="ease-state-change filter-[drop-shadow(4px_4px_0px_rgba(var(--shadow-tint),0.12))] transition-transform duration-150 hover:rotate-0 md:-rotate-1 dark:filter-[drop-shadow(4px_4px_0px_rgba(var(--shadow-tint),0.20))]"
  surfaceClass="p-5 pt-6"
>
  {#snippet accent()}
    <TapeAccent
      class="bg-on-primary-container/45 dark:bg-primary/25 -top-2.5 left-1/2 z-20 h-4 w-14 -translate-x-1/2 rotate-1"
    />
  {/snippet}

  <Card.Content class="flex flex-col gap-3">
    {#each facts as fact (fact.id)}
      <div
        class={cn(
          'flex items-center justify-between gap-2',
          fact.highlight &&
            'pt-1 border-t border-dashed border-outline-variant/60 dark:border-outline/25',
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
    {/each}
  </Card.Content>
</Card.Root>
