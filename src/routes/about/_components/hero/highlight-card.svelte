<script lang="ts">
  import PushPin from '#lib/components/icons/push-pin.svelte';
  import * as Card from '#lib/components/ui/card';
  import { SketchSeparator } from '#lib/components/ui/sketch-mark';
  import type { AboutHighlightItem } from '#lib/types/about';
  import { cn } from '#lib/utils';

  interface Props {
    item: AboutHighlightItem;
    index: number;
    class?: string;
  }

  let { item, index, class: className }: Props = $props();

  const stackTilts = ['md:-rotate-1', 'md:rotate-1', 'md:-rotate-1'] as const;
  const pinVariants = ['left', 'center', 'right'] as const;
  const tiltClass = $derived(stackTilts[index % stackTilts.length]);
  const pinVariant = $derived(pinVariants[index % pinVariants.length]);
</script>

<Card.Root
  class={cn(
    'group h-full transition-all duration-150 ease-state-change hover:rotate-0 hover:-translate-y-1',
    tiltClass,
    className,
  )}
  surfaceClass="gap-2 p-4 pt-5"
>
  {#snippet accent()}
    <PushPin
      variant={pinVariant}
      class="ease-state-change pointer-events-none absolute -top-2.5 left-1/2 z-20 -translate-x-1/2 transition-transform duration-150 group-hover:scale-110"
    />
  {/snippet}
  <Card.Header class="gap-0">
    <Card.Title class="font-headline text-title-md text-primary">
      <h2>{item.title}</h2>
    </Card.Title>
  </Card.Header>
  <Card.Content>
    <p class="text-mono-sm text-on-surface-variant font-mono">
      {#each item.items as entry, idx (entry)}
        {#if idx > 0}
          <SketchSeparator />
        {/if}
        {entry}
      {/each}
    </p>
  </Card.Content>
</Card.Root>
