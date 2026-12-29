<script lang="ts">
  import type { Picture } from 'vite-imagetools';

  import { Badge } from '#lib/components/ui/badge';
  import { TapeAccent } from '#lib/components/ui/tape-accent';
  import { UnderlinedText } from '#lib/components/ui/underlined-text';
  import type { AboutFactItem, AboutStackItem } from '#lib/data/about';

  import CoreStackCard from './core-stack-card.svelte';
  import QuickFactsCard from './quick-facts-card.svelte';

  interface Props {
    portrait: Picture;
    portraitAlt: string;
    title: string;
    lead: string;
    philosophy: string;
    facts: readonly AboutFactItem[];
    coreStack: readonly AboutStackItem[];
  }

  let {
    portrait,
    portraitAlt,
    title,
    lead,
    philosophy,
    facts,
    coreStack,
  }: Props = $props();

  const titleParts = $derived.by(() => {
    const marker = 'work & background';
    const index = title.indexOf(marker);
    if (index === -1) {
      return { before: title, underlined: '', after: '' };
    }
    return {
      before: title.slice(0, index),
      underlined: marker,
      after: title.slice(index + marker.length),
    };
  });
</script>

<section class="border-outline-variant/40 border-b">
  <div
    class="px-gutter-lg lg:px-page-margin lg:pt-section max-w-page mx-auto pt-10 pb-12 md:pt-12"
  >
    <div class="gap-gutter-xl grid grid-cols-1 items-start md:grid-cols-12">
      <!-- Left Column: Portrait + Quick Facts -->
      <div class="gap-gutter-lg flex flex-col md:col-span-5 lg:col-span-4">
        <div class="group relative">
          <div
            class="bg-primary/20 border-primary/40 ease-surface-enter absolute inset-0 rotate-3 rounded-tl-3xl rounded-tr-lg rounded-br-3xl rounded-bl-lg border transition-transform duration-240 group-hover:rotate-6"
            aria-hidden="true"
          ></div>
          <enhanced:img
            src={portrait}
            alt={portraitAlt}
            class="border-outline-variant/80 ease-surface-enter relative h-80 w-full -rotate-1 rounded-tl-3xl rounded-tr-lg rounded-br-3xl rounded-bl-lg border-2 object-cover shadow-[6px_6px_0px_0px_rgba(var(--shadow-tint),0.24)] transition-all duration-240 group-hover:rotate-0"
          />
          <TapeAccent
            class="bg-on-primary-container/55 dark:bg-primary/30 ease-surface-enter -top-2.5 left-1/2 h-4 w-16 -translate-x-1/2 -rotate-2 backdrop-blur-[1px] transition-transform duration-240 group-hover:-translate-y-0.5 group-hover:rotate-0"
          />
        </div>

        <QuickFactsCard {facts} />
      </div>

      <!-- Right Column: Bio + Core Stack -->
      <div class="gap-gutter-lg flex flex-col md:col-span-7 lg:col-span-8">
        <div class="flex flex-wrap items-center gap-3.5">
          <Badge>&gt;_ About Me</Badge>
          <span
            class="border-outline-variant bg-surface-container/35 dark:border-outline/55 dark:bg-surface-container-high/55 font-mono text-mono-sm text-on-surface-variant inline-flex items-center rounded-sm border border-dashed px-2.5 py-1"
          >
            Seattle · Systems &amp; Backend
          </span>
        </div>

        <h1
          class="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance"
        >
          {titleParts.before}{#if titleParts.underlined}
            <UnderlinedText size="lg">{titleParts.underlined}</UnderlinedText>
          {/if}{titleParts.after}
        </h1>

        <div class="flex max-w-prose flex-col gap-4">
          <p
            class="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty"
          >
            {lead}
          </p>
          <p
            class="font-body text-body-md text-on-surface-variant text-pretty"
          >
            {philosophy}
          </p>
        </div>

        <!-- Core Technical Stack -->
        <div class="grid grid-cols-1 gap-4 pt-3 sm:grid-cols-3">
          {#each coreStack as group, index (group.id)}
            <CoreStackCard {group} {index} />
          {/each}
        </div>
      </div>
    </div>
  </div>
</section>
