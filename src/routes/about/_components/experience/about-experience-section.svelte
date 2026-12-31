<script lang="ts">
  import {
    ArrowDown01Icon,
    ArrowUp01Icon,
    File02Icon,
  } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';

  import { Button } from '#lib/components/ui/button';
  import { HighlightedText } from '#lib/components/ui/highlighted-text';
  import { SketchMark } from '#lib/components/ui/sketch-mark';
  import { INITIAL_VISIBLE_EXPERIENCE_COUNT } from '#lib/data/about';
  import type { ExperienceItem } from '#lib/types/about';

  import ExperienceCard from './experience-card.svelte';

  interface Props {
    items: readonly ExperienceItem[];
    resumeUrl: string;
  }

  let { items, resumeUrl }: Props = $props();

  let isExpanded = $state(false);

  const hasMore = $derived(items.length > INITIAL_VISIBLE_EXPERIENCE_COUNT);
  const remainingCount = $derived(
    Math.max(0, items.length - INITIAL_VISIBLE_EXPERIENCE_COUNT),
  );
  const visibleItems = $derived(
    isExpanded ? items : items.slice(0, INITIAL_VISIBLE_EXPERIENCE_COUNT),
  );

  const toggleExpanded = (): void => {
    isExpanded = !isExpanded;
  };
</script>

<section
  id="resume"
  class="px-gutter-lg lg:px-page-margin max-w-page mx-auto w-full py-12 lg:py-16"
>
  <div
    class="gap-gutter-md mb-10 flex flex-col justify-between sm:flex-row sm:items-end"
  >
    <div class="flex flex-col gap-2">
      <h2
        class="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface"
      >
        <SketchMark
          variant="asterisk"
          tilt="left"
          class="mr-1.5 -translate-y-0.5"
        /><HighlightedText variant="double">Experience</HighlightedText>
        &amp; Resume
      </h2>
      <p class="font-body text-body-md text-on-surface-variant">
        2+ years building production systems, APIs, and infrastructure across
        healthcare, retail, and enterprise.
      </p>
    </div>

    <Button
      variant="secondary"
      href={resumeUrl}
      target="_blank"
      rel="noopener noreferrer"
      class="ease-state-change shrink-0 rotate-1 self-start transition-all duration-150 hover:rotate-0 sm:self-auto"
    >
      <HugeiconsIcon icon={File02Icon} size={16} class="shrink-0" />
      <span>View printable resume</span>
    </Button>
  </div>

  <div class="flex flex-col gap-5">
    {#each visibleItems as item, index (item.id)}
      <div class="animate-card-enter" style:--stagger-index={index}>
        <ExperienceCard {item} {index} />
      </div>
    {/each}
  </div>

  {#if hasMore}
    <div class="mt-8 flex justify-center">
      <Button
        variant="secondary"
        onclick={toggleExpanded}
        aria-expanded={isExpanded}
        class="ease-state-change -rotate-1 transition-all duration-150 hover:rotate-0"
      >
        {#if isExpanded}
          <span>Show less</span>
          <HugeiconsIcon icon={ArrowUp01Icon} size={16} class="shrink-0" />
        {:else}
          <span>Show more ({remainingCount})</span>
          <HugeiconsIcon icon={ArrowDown01Icon} size={16} class="shrink-0" />
        {/if}
      </Button>
    </div>
  {/if}
</section>
