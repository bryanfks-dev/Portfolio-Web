<script lang="ts">
  import { Card } from '#lib/components/ui/card';
  import type { AboutFactItem, AboutStackItem } from '#lib/data/about';
  import { cn } from '#lib/utils';

  interface Props {
    portrait: string;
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
</script>

<section class="border-light-outline-variant/40 border-b">
  <div
    class="md:px-gutter-xl lg:pt-section mx-auto max-w-300 px-5 pt-10 pb-10 md:pt-12 md:pb-12 lg:pb-12"
  >
    <div class="gap-gutter-xl grid grid-cols-1 items-start lg:grid-cols-12">
      <!-- Left Column: Portrait + Quick Facts -->
      <div class="gap-gutter-lg flex flex-col lg:col-span-4">
        <img
          src={portrait}
          alt={portraitAlt}
          class="rounded-card h-80 w-full object-cover"
        />

        <Card class="gap-3 p-5">
          {#each facts as fact (fact.id)}
            <div class="flex items-center justify-between gap-2">
              <span class="font-label text-label-sm text-light-outline">
                {fact.label}
              </span>
              <span
                class={cn(
                  'font-mono text-mono-sm',
                  fact.highlight
                    ? 'text-light-primary'
                    : 'text-light-on-surface',
                  fact.tabular && 'tabular-nums',
                )}
              >
                {fact.value}
              </span>
            </div>
          {/each}
        </Card>
      </div>

      <!-- Right Column: Bio + Core Stack -->
      <div class="gap-gutter-lg flex flex-col lg:col-span-8">
        <h1
          class="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance"
        >
          {title}
        </h1>

        <div class="flex max-w-prose flex-col gap-4">
          <p
            class="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty"
          >
            {lead}
          </p>
          <p
            class="font-body text-body-md text-light-on-surface-variant text-pretty"
          >
            {philosophy}
          </p>
        </div>

        <!-- Core Technical Stack -->
        <div class="grid grid-cols-1 gap-6 pt-4 sm:grid-cols-3">
          {#each coreStack as group (group.id)}
            <div class="flex flex-col gap-2">
              <h2 class="font-headline text-title-md text-light-primary">
                {group.title}
              </h2>
              <p class="text-mono-md text-light-on-surface-variant font-mono">
                {group.items}
              </p>
            </div>
          {/each}
        </div>
      </div>
    </div>
  </div>
</section>
