<script lang="ts">
  import { DashedLineCircleIcon, StarIcon } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';

  import { HighlightedText } from '#lib/components/ui/highlighted-text';
  import { SketchMark } from '#lib/components/ui/sketch-mark';
  import { WORK_CONTENT } from '#lib/data/work';
  import type { SkillCategory } from '#lib/types/skills';

  import SkillCard from './skill-card.svelte';

  interface Props {
    categories: readonly SkillCategory[];
  }

  let { categories }: Props = $props();
</script>

<section id="skills" class="border-outline-variant/40 border-t">
  <div class="px-gutter-lg lg:px-page-margin max-w-page mx-auto py-16">
    <div
      class="gap-gutter-md mb-10 flex flex-col justify-between sm:flex-row sm:items-end"
    >
      <div>
        <h2
          class="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface"
        >
          <SketchMark
            variant="hash"
            tilt="left"
            class="mr-1.5 -translate-y-0.5"
          /><HighlightedText variant="double">
            {WORK_CONTENT.skills.titleHighlight}
          </HighlightedText>
          {WORK_CONTENT.skills.titleSuffix}
        </h2>
        <p class="font-body text-body-md text-on-surface-variant mt-1">
          {WORK_CONTENT.skills.subtitle}
        </p>
      </div>

      <div
        class="flex shrink-0 flex-wrap items-center gap-3"
        aria-label={WORK_CONTENT.skills.legendAriaLabel}
      >
        <HighlightedText
          variant="marker"
          class="font-label text-label-sm text-on-surface mx-1"
        >
          <span class="inline-flex items-center gap-1.5 px-1 py-0.5">
            <HugeiconsIcon
              icon={StarIcon}
              size={14}
              class="text-primary shrink-0"
            />
            <span>{WORK_CONTENT.skills.preferredLabel}</span>
          </span>
        </HighlightedText>
        <span
          class="border-outline-variant bg-surface-container/35 dark:border-outline/55 dark:bg-surface-container-high/55 font-label text-label-sm text-on-surface-variant inline-flex rotate-2 items-center gap-1.5 rounded-sm border border-dashed px-2.5 py-1"
        >
          <HugeiconsIcon
            icon={DashedLineCircleIcon}
            size={14}
            class="text-outline dark:text-on-surface-variant shrink-0"
          />
          <span>{WORK_CONTENT.skills.capableLabel}</span>
        </span>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-6 pt-2 md:grid-cols-2 lg:grid-cols-3">
      {#each categories as category, categoryIndex (category.id)}
        <div
          class="animate-card-enter h-full"
          style:--stagger-index={categoryIndex}
        >
          <SkillCard {category} index={categoryIndex} />
        </div>
      {/each}
    </div>
  </div>
</section>
