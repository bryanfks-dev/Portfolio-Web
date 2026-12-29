<script lang="ts">
  import PushPin from '#lib/components/icons/push-pin.svelte';
  import * as Card from '#lib/components/ui/card';
  import type { AboutStackItem } from '#lib/types/about';
  import { cn } from '#lib/utils';

  interface Props {
    group: AboutStackItem;
    index: number;
    class?: string;
  }

  let { group, index, class: className }: Props = $props();

  const stackTilts = ['md:-rotate-1', 'md:rotate-1', 'md:-rotate-1'] as const;
  const pinVariants = ['left', 'center', 'right'] as const;
  const tiltClass = $derived(stackTilts[index % stackTilts.length]);
  const pinVariant = $derived(pinVariants[index % pinVariants.length]);
</script>

<Card.Root
  class={cn(
    'group h-full filter-[drop-shadow(4px_4px_0px_rgba(var(--shadow-tint),0.12))] dark:filter-[drop-shadow(4px_4px_0px_rgba(var(--shadow-tint),0.20))] transition-all duration-150 ease-state-change hover:rotate-0 hover:-translate-y-1',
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
      <h2>{group.title}</h2>
    </Card.Title>
  </Card.Header>
  <Card.Content>
    <p class="text-mono-sm text-on-surface-variant font-mono">
      {group.items}
    </p>
  </Card.Content>
</Card.Root>
