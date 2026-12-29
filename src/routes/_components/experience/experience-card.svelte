<script lang="ts">
  import CloudscaleLogo from '#lib/components/icons/cloudscale-logo.svelte';
  import FincoreLogo from '#lib/components/icons/fincore-logo.svelte';
  import Paperclip from '#lib/components/icons/paperclip.svelte';
  import PayrailLogo from '#lib/components/icons/payrail-logo.svelte';
  import * as Card from '#lib/components/ui/card';
  import type { ExperienceItem } from '#lib/data/about';
  import { cn } from '#lib/utils';

  interface Props {
    item: ExperienceItem;
    index: number;
  }

  let { item, index }: Props = $props();

  const tiltClasses = ['md:-rotate-1', 'md:rotate-1', 'md:-rotate-1'] as const;
  const tiltClass = $derived(tiltClasses[index % tiltClasses.length]);
</script>

<Card.Root
  as="article"
  class={cn(
    'group h-full filter-[drop-shadow(4px_4px_0px_rgba(var(--shadow-tint),0.16))] dark:filter-[drop-shadow(4px_4px_0px_rgba(var(--shadow-tint),0.24))] transition-all duration-240 ease-surface-enter hover:rotate-0 hover:-translate-y-1',
    tiltClass,
  )}
  surfaceClass="p-5 gap-2.5"
>
  {#snippet accent()}
    <Paperclip
      class="ease-state-change pointer-events-none absolute -top-3 right-4 z-20 rotate-12 transition-transform duration-150 group-hover:scale-110"
    />
  {/snippet}

  <Card.Header
    class="border-outline-variant/70 gap-0 rounded-none border-b border-dashed px-0 [.border-b]:pb-2"
  >
    <span
      class="bg-on-primary-container/30 border-on-surface/20 dark:bg-primary/15 dark:border-primary/40 text-mono-sm text-on-surface inline-flex w-fit items-center rounded-sm border px-2 py-0.5 font-mono tabular-nums"
    >
      {item.period}
    </span>
  </Card.Header>

  <Card.Content class="flex flex-col gap-2.5 px-0">
    <Card.Title class="font-headline text-title-lg text-on-surface">
      <h3>{item.role}</h3>
    </Card.Title>
    <div class="flex items-center gap-2">
      <span
        class="bg-primary/15 border-primary/35 text-primary inline-flex size-6 shrink-0 items-center justify-center rounded-xs border"
        aria-hidden="true"
      >
        {#if item.id === 'payrail'}
          <PayrailLogo class="size-3.5" />
        {:else if item.id === 'cloudscale'}
          <CloudscaleLogo class="size-3.5" />
        {:else}
          <FincoreLogo class="size-3.5" />
        {/if}
      </span>
      <p class="font-body text-label-lg text-primary">
        {item.company}
      </p>
    </div>
    <p class="font-body text-body-md text-on-surface-variant pt-0.5">
      {item.summary}
    </p>
  </Card.Content>
</Card.Root>
