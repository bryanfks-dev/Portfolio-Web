<script lang="ts">
  import {
    ArrowLeft02Icon,
    ArrowRight02Icon,
  } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';

  import { SketchSeparatedText } from '#lib/components/ui/sketch-mark';

  interface Props {
    prevSlug: string;
    prevTitle: string;
    nextSlug: string;
    nextTitle: string;
  }

  let { prevSlug, prevTitle, nextSlug, nextTitle }: Props = $props();
</script>

<section class="px-gutter-lg lg:px-page-margin max-w-page mx-auto w-full pb-16">
  <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
    <a
      href="/projects/{prevSlug}"
      class="group bg-surface-container-lowest hover:bg-surface-container border-on-surface/15 ease-state-change flex min-w-0 cursor-pointer items-center justify-between gap-4 rounded-md border-2 p-6 shadow-[4px_4px_0px_0px_rgba(var(--shadow-tint),0.14)] transition-all duration-150 hover:-translate-y-1 hover:rotate-0 md:-rotate-1"
    >
      <HugeiconsIcon
        icon={ArrowLeft02Icon}
        size={20}
        class="text-secondary ease-state-change shrink-0 transition-transform duration-150 group-hover:-translate-x-1"
      />
      <div class="flex min-w-0 flex-col gap-1 text-right">
        <span class="text-mono-sm text-outline font-mono">
          Previous project
        </span>
        <span class="font-headline text-title-lg text-on-surface">
          <SketchSeparatedText text={prevTitle} />
        </span>
      </div>
    </a>

    <a
      href="/projects/{nextSlug}"
      class="group bg-surface-container-lowest hover:bg-surface-container border-on-surface/15 ease-state-change flex min-w-0 cursor-pointer items-center justify-between gap-4 rounded-md border-2 p-6 shadow-[4px_4px_0px_0px_rgba(var(--shadow-tint),0.14)] transition-all duration-150 hover:-translate-y-1 hover:rotate-0 md:rotate-1"
    >
      <div class="flex min-w-0 flex-col gap-1">
        <span class="text-mono-sm text-outline font-mono">Next project</span>
        <span class="font-headline text-title-lg text-on-surface">
          <SketchSeparatedText text={nextTitle} />
        </span>
      </div>
      <HugeiconsIcon
        icon={ArrowRight02Icon}
        size={20}
        class="text-primary ease-state-change shrink-0 transition-transform duration-150 group-hover:translate-x-1"
      />
    </a>
  </div>
</section>
