<script lang="ts">
  import * as Card from '#lib/components/ui/card';
  import { SketchSeparator } from '#lib/components/ui/sketch-mark';
  import { TapeAccent } from '#lib/components/ui/tape-accent';
  import { cn } from '#lib/utils';

  interface Props {
    name: string;
    location: string;
    experience: string;
    stack: readonly string[];
    availability?: string;
    class?: string;
  }

  let {
    name,
    location,
    experience,
    stack,
    availability,
    class: className,
  }: Props = $props();
</script>

<Card.Root
  peel="sm"
  class={cn(
    'w-full max-w-52 min-w-0 rotate-1',
    className,
  )}
  surfaceClass="gap-2 p-3.5 pt-4 pb-6"
>
  {#snippet accent()}
    <TapeAccent
      class="bg-on-primary-container/45 dark:bg-primary/25 -top-2 left-1/2 z-20 h-3 w-10 -translate-x-1/2 -rotate-1"
    />
  {/snippet}

  <Card.Header
    class="border-outline-variant/65 dark:border-outline/25 gap-0.5 border-b border-dashed pb-2"
  >
    <Card.Title
      class="font-headline text-title-md text-on-surface leading-tight"
    >
      {name}
    </Card.Title>
    <Card.Description class="text-mono-sm text-outline font-mono tabular-nums">
      {experience}
    </Card.Description>
  </Card.Header>

  <Card.Content class="flex flex-col gap-2">
    <div class="flex flex-col gap-1">
      <span class="text-mono-sm text-on-surface-variant font-mono">
        {location}
      </span>
      <span class="text-mono-sm text-on-surface-variant font-mono">
        {#each stack as item, index (item)}
          {#if index > 0}
            <SketchSeparator />
          {/if}
          {item}
        {/each}
      </span>
    </div>
    {#if availability}
      <span
        class="bg-on-primary-container/30 border-on-surface/15 text-mono-sm text-primary dark:bg-primary/15 dark:border-primary/35 inline-flex w-fit items-center gap-1.5 rounded-xs border px-2 py-0.5 font-mono"
      >
        {availability}
      </span>
    {/if}
  </Card.Content>
</Card.Root>
