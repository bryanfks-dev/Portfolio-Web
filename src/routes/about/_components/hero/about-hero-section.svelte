<script lang="ts">
  import type { Picture } from 'vite-imagetools';

  import { HighlightedText } from '#lib/components/ui/highlighted-text';
  import { TapeAccent } from '#lib/components/ui/tape-accent';
  import type { AboutFactItem, AboutHighlightItem } from '#lib/types/about';

  import HighlightCard from './highlight-card.svelte';
  import QuickFactsCard from './quick-facts-card.svelte';

  interface Props {
    portrait: Picture;
    portraitAlt: string;
    lead: string;
    philosophy: string;
    facts: readonly AboutFactItem[];
    highlights: readonly AboutHighlightItem[];
  }

  let {
    portrait,
    portraitAlt,
    lead,
    philosophy,
    facts,
    highlights,
  }: Props = $props();
</script>

<section class="border-outline-variant/40 border-b">
  <div
    class="px-gutter-lg lg:px-page-margin lg:pt-section max-w-page mx-auto pt-10 pb-12 md:pt-12"
  >
    <div class="gap-gutter-xl grid grid-cols-1 items-start sm:grid-cols-12">
      <!-- Left Column: Portrait + Quick Facts -->
      <div class="gap-gutter-lg flex flex-col sm:col-span-5 lg:col-span-4">
        <div
          class="group relative mx-auto w-full max-w-56 sm:max-w-64 lg:max-w-72"
        >
          <div
            class="bg-primary/20 border-primary/40 ease-surface-enter absolute inset-0 rotate-3 rounded-tl-3xl rounded-tr-lg rounded-br-3xl rounded-bl-lg border transition-transform duration-240 group-hover:rotate-6"
            aria-hidden="true"
          ></div>
          <enhanced:img
            src={portrait}
            alt={portraitAlt}
            class="border-outline-variant/80 ease-surface-enter relative aspect-4/5 w-full -rotate-1 rounded-tl-3xl rounded-tr-lg rounded-br-3xl rounded-bl-lg border-2 object-cover object-top shadow-[6px_6px_0px_0px_rgba(var(--shadow-tint),0.24)] transition-all duration-240 group-hover:rotate-0 group-hover:shadow-[9px_9px_0px_0px_rgba(var(--shadow-tint),0.38)] dark:group-hover:shadow-[9px_9px_0px_0px_rgba(var(--shadow-tint),0.50)]"
          />
          <TapeAccent
            class="bg-on-primary-container/55 dark:bg-primary/30 ease-surface-enter -top-2.5 left-1/2 h-4 w-16 -translate-x-1/2 -rotate-2 backdrop-blur-[1px] transition-transform duration-240 group-hover:-translate-y-0.5 group-hover:rotate-0"
          />
        </div>

        <QuickFactsCard {facts} />
      </div>

      <!-- Right Column: Bio + Highlights -->
      <div class="gap-gutter-lg flex flex-col sm:col-span-7 lg:col-span-8">
        <HighlightedText
          variant="marker"
          class="text-mono-sm text-primary self-start font-mono tracking-wider tabular-nums"
        >
          &gt;_ About Me
        </HighlightedText>

        <h1
          class="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance"
        >
          About my <HighlightedText size="lg">work &amp; background</HighlightedText>.
        </h1>

        <div class="flex max-w-prose flex-col gap-4">
          <p
            class="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty"
          >
            {lead}
          </p>
          <p class="font-body text-body-md text-on-surface-variant text-pretty">
            {philosophy}
          </p>
        </div>

        <!-- Personal Highlights -->
        <div class="grid grid-cols-1 gap-4 pt-3 md:grid-cols-2 lg:grid-cols-3">
          {#each highlights as highlight, index (highlight.id)}
            <div
              class="animate-card-enter h-full md:last:col-span-2 lg:last:col-span-1"
              style:--stagger-index={index}
            >
              <HighlightCard item={highlight} {index} />
            </div>
          {/each}
        </div>
      </div>
    </div>
  </div>
</section>
