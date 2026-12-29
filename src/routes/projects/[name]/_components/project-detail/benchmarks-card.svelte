<script lang="ts">
  import * as Card from '#lib/components/ui/card';
  import { TapeAccent } from '#lib/components/ui/tape-accent';

  interface Props {
    metrics: string;
  }

  let { metrics }: Props = $props();
</script>

<Card.Root
  class="ease-state-change filter-[drop-shadow(4px_4px_0px_rgba(var(--shadow-tint),0.12))] transition-transform duration-150 hover:rotate-0 md:rotate-[-0.5deg] dark:filter-[drop-shadow(4px_4px_0px_rgba(var(--shadow-tint),0.20))]"
  surfaceClass="border-primary/45 gap-2.5 border-dashed p-6 pt-7"
>
  {#snippet accent()}
    <TapeAccent
      class="bg-on-primary-container/45 dark:bg-primary/25 -top-2.5 left-8 z-20 h-4 w-16 -rotate-3"
    />
    <TapeAccent
      class="bg-on-primary-container/45 dark:bg-primary/25 -top-2.5 right-8 z-20 h-4 w-16 rotate-3"
    />
  {/snippet}

  <Card.Header class="gap-0">
    <span
      class="bg-primary/10 text-mono-sm text-primary inline-flex w-fit items-center gap-1.5 rounded-xs px-2 py-0.5 font-mono"
    >
      &gt;_ KEY INVARIANTS &amp; BENCHMARKS
    </span>
  </Card.Header>

  <Card.Content>
    <p class="text-mono-md text-on-surface font-mono">
      {metrics}
    </p>
  </Card.Content>
</Card.Root>
