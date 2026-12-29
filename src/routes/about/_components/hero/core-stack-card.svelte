<script lang="ts">
  import * as Card from '#lib/components/ui/card';
  import type { AboutStackItem } from '#lib/data/about';
  import { cn } from '#lib/utils';

  interface Props {
    group: AboutStackItem;
    index: number;
  }

  let { group, index }: Props = $props();

  const stackTilts = ['md:-rotate-1', 'md:rotate-1', 'md:-rotate-1'] as const;
  const tiltClass = $derived(stackTilts[index % stackTilts.length]);
</script>

<Card.Root
  class={cn(
    'h-full [filter:drop-shadow(4px_4px_0px_rgba(var(--shadow-tint),0.12))] dark:[filter:drop-shadow(4px_4px_0px_rgba(var(--shadow-tint),0.20))] transition-all duration-150 ease-state-change hover:rotate-0 hover:-translate-y-1',
    tiltClass,
  )}
  surfaceClass="p-4 gap-2"
>
  <Card.Header class="gap-0 px-0">
    <Card.Title class="font-headline text-title-md text-primary">
      <h2>{group.title}</h2>
    </Card.Title>
  </Card.Header>
  <Card.Content class="px-0">
    <p class="text-mono-sm text-on-surface-variant font-mono">
      {group.items}
    </p>
  </Card.Content>
</Card.Root>
