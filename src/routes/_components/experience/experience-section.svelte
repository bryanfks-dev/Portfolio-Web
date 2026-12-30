<script lang="ts">
  import { ArrowRight02Icon, File01Icon } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';

  import { HighlightedText } from '#lib/components/ui/highlighted-text';
  import { SketchMark } from '#lib/components/ui/sketch-mark';
  import { WORK_CONTENT } from '#lib/data/work';
  import type { ExperienceItem } from '#lib/types/about';

  import ExperienceCard from './experience-card.svelte';

  interface Props {
    items: readonly ExperienceItem[];
  }

  let { items }: Props = $props();
</script>

<section id="experience" class="border-outline-variant/35 border-t">
  <div class="px-gutter-lg lg:px-page-margin max-w-page mx-auto py-16">
    <div
      class="gap-gutter-md mb-10 flex flex-col justify-between sm:flex-row sm:items-end"
    >
      <h2
        class="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface"
      >
        {WORK_CONTENT.experience.titlePrefix}
        <HighlightedText>
          {WORK_CONTENT.experience.titleHighlight}
        </HighlightedText>
        <SketchMark variant="question" class="-mt-1 ml-0.5 align-middle" />
      </h2>

      <a
        href="/about#resume"
        class="group font-label text-label-lg text-primary decoration-primary/60 hover:decoration-primary focus-visible:outline-primary ease-state-change inline-flex shrink-0 items-center gap-1.5 rounded-xs underline decoration-dashed underline-offset-4 transition-all duration-150 hover:-translate-y-0.5 hover:-rotate-1 focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        <HugeiconsIcon
          icon={File01Icon}
          size={16}
          class="ease-state-change shrink-0 transition-transform duration-150 group-hover:-rotate-12"
        />
        <span>{WORK_CONTENT.experience.ctaLabel}</span>
        <HugeiconsIcon
          icon={ArrowRight02Icon}
          size={16}
          class="ease-state-change shrink-0 transition-transform duration-150 group-hover:translate-x-1"
        />
      </a>
    </div>

    <div class="grid grid-cols-1 items-stretch gap-6 pt-2 md:grid-cols-3">
      {#each items as item, index (item.id)}
        <div class="animate-card-enter h-full" style:--stagger-index={index}>
          <ExperienceCard {item} {index} />
        </div>
      {/each}
    </div>
  </div>
</section>
