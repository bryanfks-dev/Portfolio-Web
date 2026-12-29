<script lang="ts">
  import { ArrowUpRight01Icon } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';

  import CloudscaleLogo from '#lib/components/icons/cloudscale-logo.svelte';
  import FincoreLogo from '#lib/components/icons/fincore-logo.svelte';
  import Paperclip from '#lib/components/icons/paperclip.svelte';
  import PayrailLogo from '#lib/components/icons/payrail-logo.svelte';
  import * as Card from '#lib/components/ui/card';
  import type { DetailedExperienceItem } from '#lib/data/about';
  import { cn } from '#lib/utils';

  interface Props {
    item: DetailedExperienceItem;
    index: number;
  }

  let { item, index }: Props = $props();
</script>

<Card.Root
  as="article"
  class={cn(
    'group [filter:drop-shadow(4px_4px_0px_rgba(var(--shadow-tint),0.14))] dark:[filter:drop-shadow(4px_4px_0px_rgba(var(--shadow-tint),0.22))] transition-all duration-240 ease-surface-enter hover:rotate-0 hover:-translate-y-1',
    index % 2 === 0 ? 'md:-rotate-[0.6deg]' : 'md:rotate-[0.6deg]',
  )}
  surfaceClass="p-6"
>
  {#snippet accent()}
    <Paperclip
      class="ease-state-change pointer-events-none absolute -top-3 right-4 z-20 rotate-12 transition-transform duration-150 group-hover:scale-110"
    />
  {/snippet}

  <Card.Content
    class="grid grid-cols-1 items-center gap-5 px-0 md:grid-cols-12"
  >
    <div class="flex items-start gap-3.5 md:col-span-4">
      <div
        class={cn(
          'bg-surface-container border border-on-surface/10 mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-sm transition-transform duration-150 ease-state-change group-hover:rotate-0',
          index % 2 === 0 ? '-rotate-3' : 'rotate-3',
        )}
        aria-hidden="true"
        title={item.company}
      >
        {#if item.id === 'payrail'}
          <PayrailLogo />
        {:else if item.id === 'cloudscale'}
          <CloudscaleLogo />
        {:else}
          <FincoreLogo />
        {/if}
      </div>

      <div class="flex min-w-0 flex-col gap-1.5">
        <span
          class="bg-on-primary-container/30 border-on-surface/15 text-mono-sm text-primary dark:bg-primary/15 dark:border-primary/35 inline-flex w-fit items-center rounded-xs border px-2 py-0.5 font-mono tabular-nums"
        >
          {item.period}
        </span>
        <h3 class="font-headline text-title-lg text-on-surface">
          {item.role}
        </h3>

        {#if item.companyUrl}
          <div
            class="font-body text-label-lg flex flex-wrap items-center gap-x-1.5 gap-y-0.5"
          >
            <a
              href={item.companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit {item.company} website"
              class="text-on-surface hover:text-primary ease-state-change focus-visible:outline-primary inline-flex items-center gap-1 rounded-xs transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <span>{item.company}</span>
              <HugeiconsIcon
                icon={ArrowUpRight01Icon}
                size={15}
                class="text-primary shrink-0"
              />
            </a>
            <span class="text-outline" aria-hidden="true">·</span>
            <span class="text-outline">{item.location}</span>
          </div>
        {:else}
          <span class="font-body text-label-lg text-outline">
            {item.company} · {item.location}
          </span>
        {/if}
      </div>
    </div>

    <div
      class="md:border-outline-variant/65 flex flex-col gap-2 md:col-span-8 md:border-l md:border-dashed md:pl-6"
    >
      <p class="font-body text-body-md text-on-surface-variant text-pretty">
        {item.summary}
      </p>
    </div>
  </Card.Content>
</Card.Root>
