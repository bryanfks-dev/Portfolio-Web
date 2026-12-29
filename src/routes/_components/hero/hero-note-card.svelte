<script lang="ts">
  import * as Card from '#lib/components/ui/card';
  import { TapeAccent } from '#lib/components/ui/tape-accent';
  import { cn } from '#lib/utils';

  interface Props {
    name: string;
    location: string;
    experience?: string;
    stack?: string;
    availability?: string;
    class?: string;
  }

  let {
    name,
    location,
    experience = '8+ yrs backend',
    stack = 'Go · Rust · SQL',
    availability = 'Open to roles',
    class: className,
  }: Props = $props();
</script>

<Card.Root
  peel="sm"
  class={cn(
    'w-full max-w-52 min-w-0 rotate-1 filter-[drop-shadow(4px_4px_0px_rgba(var(--shadow-tint),0.14))] dark:filter-[drop-shadow(4px_4px_0px_rgba(var(--shadow-tint),0.20))]',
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
    class="border-outline-variant/65 gap-0.5 rounded-none border-b border-dashed px-0 [.border-b]:pb-2"
  >
    <Card.Title class="font-headline text-title-md text-on-surface leading-tight">
      {name}
    </Card.Title>
    <Card.Description class="text-mono-sm text-outline font-mono tabular-nums">
      {experience}
    </Card.Description>
  </Card.Header>

  <Card.Content class="flex flex-col gap-2 px-0">
    <div class="flex flex-col gap-1">
      <span class="text-mono-sm text-on-surface-variant font-mono">
        {location} · PST
      </span>
      <span class="text-mono-sm text-on-surface-variant font-mono">
        {stack}
      </span>
    </div>
    <span
      class="bg-on-primary-container/30 border-on-surface/15 text-mono-sm text-primary dark:bg-primary/15 dark:border-primary/35 inline-flex w-fit items-center gap-1.5 rounded-xs border px-2 py-0.5 font-mono"
    >
      {availability}
    </span>
  </Card.Content>
</Card.Root>
