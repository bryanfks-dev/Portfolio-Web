<script lang="ts">
  import { ArrowRight02Icon, File01Icon } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';

  import NavUnderline from '#lib/components/icons/NavUnderline.svelte';
  import Paperclip from '#lib/components/icons/Paperclip.svelte';
  import QuestionMarkSketch from '#lib/components/icons/QuestionMarkSketch.svelte';
  import { Card } from '#lib/components/ui/card';
  import type { ExperienceItem } from '#lib/data/about';
  import { cn } from '#lib/utils';

  interface Props {
    items: readonly ExperienceItem[];
  }

  let { items }: Props = $props();

  const tiltClasses = ['md:-rotate-1', 'md:rotate-1', 'md:-rotate-1'] as const;
</script>

<section id="experience" class="border-light-outline-variant/35 border-t">
  <div class="md:px-gutter-xl mx-auto max-w-300 px-5 py-12 lg:py-16">
    <div
      class="md:gap-gutter-md mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end lg:mb-10"
    >
      <h2
        class="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface"
      >
        Where I've
        <span class="relative inline-block">
          Been
          <NavUnderline
            class="text-light-primary/75 absolute -bottom-1 left-0 h-2.5 w-full"
          />
        </span>
        <QuestionMarkSketch
          class="text-light-primary -mt-1 ml-0.5 inline-block h-7 w-5 rotate-6 align-middle"
        />
      </h2>

      <a
        href="/about#resume"
        class="group font-label text-label-lg text-light-primary decoration-light-primary/60 hover:decoration-light-primary focus-visible:outline-light-primary ease-state-change inline-flex shrink-0 items-center gap-1.5 rounded-xs underline decoration-dashed underline-offset-4 transition-all duration-150 hover:-translate-y-0.5 hover:-rotate-1 focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        <HugeiconsIcon
          icon={File01Icon}
          size={16}
          className="shrink-0 transition-transform duration-150 ease-state-change group-hover:-rotate-12"
        />
        <span>View full resume &amp; bio</span>
        <HugeiconsIcon
          icon={ArrowRight02Icon}
          size={16}
          className="shrink-0 transition-transform duration-150 ease-state-change group-hover:translate-x-1"
        />
      </a>
    </div>

    <div class="grid grid-cols-1 items-stretch gap-6 pt-2 md:grid-cols-3">
      {#each items as item, index (item.id)}
        <Card
          as="article"
          class={cn(
            'group relative rounded-md p-5 border-2 border-light-on-surface/15 shadow-[4px_4px_0px_0px_rgba(115,92,0,0.16)] transition-all duration-240 ease-surface-enter hover:rotate-0 hover:-translate-y-1 flex flex-col gap-2.5',
            tiltClasses[index % tiltClasses.length],
          )}
        >
          <Paperclip
            class="ease-state-change pointer-events-none absolute -top-3 right-4 z-10 rotate-12 transition-transform duration-150 group-hover:scale-110"
          />

          <div
            class="border-light-outline-variant/70 border-b border-dashed pb-2"
          >
            <span
              class="bg-light-on-primary-container/30 border-light-on-surface/20 font-mono text-mono-sm text-light-on-surface inline-flex items-center rounded-sm border px-2 py-0.5 tabular-nums"
            >
              {item.period}
            </span>
          </div>

          <h3 class="font-headline text-title-lg text-light-on-surface">
            {item.role}
          </h3>
          <p class="font-body text-label-lg text-light-primary">
            {item.company}
          </p>
          <p class="font-body text-body-md text-light-on-surface-variant pt-0.5">
            {item.summary}
          </p>
        </Card>
      {/each}
    </div>
  </div>
</section>
