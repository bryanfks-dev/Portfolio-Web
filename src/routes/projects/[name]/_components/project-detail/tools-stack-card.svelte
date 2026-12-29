<script lang="ts">
  import * as Card from '#lib/components/ui/card';
  import { TapeAccent } from '#lib/components/ui/tape-accent';
  import { UnderlinedText } from '#lib/components/ui/underlined-text';
  import type { ProjectToolItem } from '#lib/data/projects';
  import { cn } from '#lib/utils';

  interface Props {
    tools: readonly ProjectToolItem[];
    class?: string;
  }

  let { tools, class: className }: Props = $props();
</script>

<Card.Root
  as="aside"
  class={cn(
    'filter-[drop-shadow(5px_5px_0px_rgba(var(--shadow-tint),0.14))] dark:filter-[drop-shadow(5px_5px_0px_rgba(var(--shadow-tint),0.22))] ease-surface-enter transition-transform duration-240 hover:rotate-0 lg:rotate-1',
    className,
  )}
  surfaceClass="gap-4 p-6 pt-7"
>
  {#snippet accent()}
    <TapeAccent
      class="bg-on-primary-container/45 dark:bg-primary/25 -top-2.5 left-1/2 z-20 h-5 w-16 -translate-x-1/2 -rotate-2"
    />
  {/snippet}

  <Card.Header class="gap-0">
    <Card.Title class="font-headline text-title-lg text-on-surface">
      <h2>Tools &amp; <UnderlinedText variant="double">Stack</UnderlinedText></h2>
    </Card.Title>
  </Card.Header>

  <Card.Content>
    <ul class="font-body text-body-md text-on-surface flex flex-col gap-2.5">
      {#each tools as tool (tool.label)}
        <li
          class="bg-on-primary-container/25 border-on-surface/15 dark:bg-primary/10 dark:border-primary/30 inline-flex items-center gap-2.5 rounded-sm border px-3 py-2"
        >
          <img
            src={`https://cdn.simpleicons.org/${tool.iconSlug}/574500`}
            alt=""
            width="16"
            height="16"
            class="size-4 shrink-0 dark:hidden"
          />
          <img
            src={`https://cdn.simpleicons.org/${tool.iconSlug}/F2CA50`}
            alt=""
            width="16"
            height="16"
            class="hidden size-4 shrink-0 dark:block"
          />
          <span>{tool.label}</span>
        </li>
      {/each}
    </ul>
  </Card.Content>
</Card.Root>
