<script lang="ts">
  import * as Card from '#lib/components/ui/card';
  import { HighlightedText } from '#lib/components/ui/highlighted-text';
  import { TapeAccent } from '#lib/components/ui/tape-accent';
  import { cn } from '#lib/utils';

  interface Props {
    notes: readonly string[];
    class?: string;
  }

  let { notes, class: className }: Props = $props();
</script>

<Card.Root
  as="aside"
  peel="sm"
  class={cn(
    'ease-surface-enter transition-all duration-240 hover:rotate-0 lg:-rotate-1',
    className,
  )}
  surfaceClass="border-primary/40 gap-4 border-dashed p-6 pt-7 pb-7"
>
  {#snippet accent()}
    <TapeAccent
      class="bg-on-primary-container/45 dark:bg-primary/25 -top-2.5 left-1/2 z-20 h-5 w-16 -translate-x-1/2 rotate-2"
    />
  {/snippet}

  <Card.Header class="gap-0">
    <Card.Title class="font-headline text-title-lg text-on-surface">
      <h2>
        Important <HighlightedText variant="marker">Notes</HighlightedText>
      </h2>
    </Card.Title>
  </Card.Header>

  <Card.Content>
    {#if notes.length === 1}
      <p class="font-body text-body-md text-on-surface-variant leading-relaxed">
        {notes[0]}
      </p>
    {:else}
      <ul
        class="font-body text-body-md text-on-surface-variant flex list-disc flex-col gap-2.5 pl-4 leading-relaxed"
      >
        {#each notes as note (note)}
          <li>{note}</li>
        {/each}
      </ul>
    {/if}
  </Card.Content>
</Card.Root>
