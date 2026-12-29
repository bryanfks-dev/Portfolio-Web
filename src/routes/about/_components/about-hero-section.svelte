<script lang="ts">
  import type { Picture } from 'vite-imagetools';

  import { Badge } from '#lib/components/ui/badge';
  import { Card } from '#lib/components/ui/card';
  import { TapeAccent } from '#lib/components/ui/tape-accent';
  import { UnderlinedText } from '#lib/components/ui/underlined-text';
  import type { AboutFactItem, AboutStackItem } from '#lib/data/about';
  import { cn } from '#lib/utils';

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

  const stackTilts = ['md:-rotate-1', 'md:rotate-1', 'md:-rotate-1'] as const;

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
    class="md:px-gutter-xl lg:pt-section max-w-page mx-auto px-5 pt-10 pb-12 md:pt-12"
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

        <Card
          class="[filter:drop-shadow(4px_4px_0px_rgba(var(--shadow-tint),0.12))] dark:[filter:drop-shadow(4px_4px_0px_rgba(var(--shadow-tint),0.20))] ease-state-change transition-transform duration-150 hover:rotate-0 md:-rotate-1"
          surfaceClass="gap-3 p-5 pt-6"
        >
          {#snippet accent()}
            <TapeAccent
              class="bg-on-primary-container/45 dark:bg-primary/25 -top-2.5 left-1/2 z-20 h-4 w-14 -translate-x-1/2 rotate-1"
            />
          {/snippet}
          {#each facts as fact (fact.id)}
            <div
              class={cn(
                'flex items-center justify-between gap-2',
                fact.highlight &&
                  'pt-1 border-t border-dashed border-outline-variant/60',
              )}
            >
              <span class="font-label text-label-sm text-outline">
                {fact.label}
              </span>
              {#if fact.highlight}
                <span
                  class="bg-on-primary-container/30 border-on-surface/15 font-mono text-mono-sm text-primary dark:bg-primary/15 dark:border-primary/35 inline-flex items-center rounded-xs border px-2 py-0.5"
                >
                  {fact.value}
                </span>
              {:else}
                <span
                  class={cn(
                    'font-mono text-mono-sm text-on-surface',
                    fact.tabular && 'tabular-nums',
                  )}
                >
                  {fact.value}
                </span>
              {/if}
            </div>
          {/each}
        </Card>
      </div>

      <!-- Right Column: Bio + Core Stack -->
      <div class="gap-gutter-lg flex flex-col md:col-span-7 lg:col-span-8">
        <div class="flex flex-wrap items-center gap-3.5">
          <Badge>&gt;_ About Me</Badge>
          <span
            class="border-outline-variant font-mono text-mono-sm text-on-surface-variant inline-flex items-center rounded-sm border border-dashed px-2.5 py-1"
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
            <Card
              class={cn(
                'h-full [filter:drop-shadow(4px_4px_0px_rgba(var(--shadow-tint),0.12))] dark:[filter:drop-shadow(4px_4px_0px_rgba(var(--shadow-tint),0.20))] transition-all duration-150 ease-state-change hover:rotate-0 hover:-translate-y-1',
                stackTilts[index % stackTilts.length],
              )}
              surfaceClass="p-4 gap-2"
            >
              <h2 class="font-headline text-title-md text-primary">
                {group.title}
              </h2>
              <p class="text-mono-sm text-on-surface-variant font-mono">
                {group.items}
              </p>
            </Card>
          {/each}
        </div>
      </div>
    </div>
  </div>
</section>
