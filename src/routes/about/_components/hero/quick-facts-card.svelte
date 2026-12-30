<script lang="ts">
  import * as Card from '#lib/components/ui/card';
  import { TapeAccent } from '#lib/components/ui/tape-accent';
  import type { AboutFactItem } from '#lib/types/about';

  import QuickFactsItem from './quick-facts-item.svelte';

  interface Props {
    facts: readonly AboutFactItem[];
  }

  let { facts }: Props = $props();
</script>

<Card.Root
  class="ease-state-change transition-all duration-150 hover:rotate-0 md:-rotate-1"
  surfaceClass="p-5 pt-6"
>
  {#snippet accent()}
    <TapeAccent
      class="bg-on-primary-container/45 dark:bg-primary/25 -top-2.5 left-1/2 z-20 h-4 w-14 -translate-x-1/2 rotate-1"
    />
  {/snippet}

  <Card.Content class="flex flex-col gap-3">
    {#each facts as fact (fact.id)}
      <QuickFactsItem {fact} />
    {/each}
  </Card.Content>
</Card.Root>
