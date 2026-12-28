<script lang="ts">
  import { ArrowRight02Icon } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';

  import PushPin from '#lib/components/icons/PushPin.svelte';
  import { Card } from '#lib/components/ui/card';
  import type { ProjectItem } from '#lib/data/projects';
  import { cn } from '#lib/utils';

  interface Props {
    project: ProjectItem;
    featuredWideOnTablet?: boolean;
    pinVariant?: 'left' | 'center' | 'right';
    tiltIndex?: number;
    onSelectNotes?: (project: ProjectItem) => void;
  }

  let {
    project,
    featuredWideOnTablet = false,
    pinVariant = 'center',
    tiltIndex = 0,
    onSelectNotes,
  }: Props = $props();

  const tiltClasses = ['md:-rotate-2', 'md:rotate-2', 'md:-rotate-1'] as const;
  const tiltClass = $derived(tiltClasses[tiltIndex % tiltClasses.length]);

  const handleDetailsClick = (event: MouseEvent): void => {
    if (!onSelectNotes) return;
    event.preventDefault();
    onSelectNotes(project);
  };
</script>

<Card
  as="article"
  class={cn(
    'group relative h-full rounded-md p-5 pt-6 flex flex-col justify-between gap-4 border-2 border-light-on-surface/15 shadow-[6px_6px_0px_0px_rgba(115,92,0,0.18)] transition-all duration-240 ease-surface-enter hover:rotate-0 hover:-translate-y-2 hover:shadow-[9px_9px_0px_0px_rgba(115,92,0,0.34)]',
    tiltClass,
    featuredWideOnTablet &&
      'md:col-span-2 md:grid md:grid-cols-12 md:gap-5 md:items-center lg:col-span-1 lg:flex lg:flex-col lg:items-stretch',
  )}
>
  <PushPin
    variant={pinVariant}
    class="ease-state-change pointer-events-none absolute -top-2.5 left-1/2 z-10 -translate-x-1/2 transition-transform duration-150 group-hover:scale-110"
  />

  <div
    class={cn(
      'flex flex-col gap-3.5',
      featuredWideOnTablet && 'md:contents lg:flex lg:flex-col lg:gap-3.5',
    )}
  >
    <div
      class={cn(
        'relative overflow-hidden rounded-sm border border-light-on-surface/10',
        featuredWideOnTablet && 'md:col-span-5',
      )}
    >
      <img
        src={project.image}
        alt={project.imageAlt}
        class={cn(
          'w-full object-cover transition-transform duration-240 ease-surface-enter group-hover:scale-[1.06]',
          featuredWideOnTablet ? 'h-48 md:h-44 lg:h-48' : 'h-48',
        )}
      />
    </div>

    <div
      class={cn(
        'flex flex-col gap-2.5',
        featuredWideOnTablet &&
          'md:col-span-7 md:justify-between md:h-full lg:justify-start lg:h-auto',
      )}
    >
      <div class="flex flex-col gap-2.5">
        <header class="flex items-start justify-between gap-3">
          <div class="flex flex-col gap-1">
            <h3 class="font-headline text-title-lg text-light-on-surface">
              {project.title}
            </h3>
            <p class="text-mono-sm text-light-outline font-mono">
              {project.stack}
            </p>
          </div>
          <span
            class="text-mono-sm text-light-primary shrink-0 font-mono tabular-nums"
          >
            {project.year}
          </span>
        </header>

        <p
          class="font-body text-body-md text-light-on-surface-variant text-pretty"
        >
          {project.summary}
        </p>
      </div>

      {#if featuredWideOnTablet}
        <footer
          class="border-light-outline-variant/70 hidden items-center justify-between gap-4 border-t border-dashed pt-3 md:flex lg:hidden"
        >
          <span
            class="bg-light-surface-container font-mono text-mono-sm text-light-on-surface-variant rounded-full px-2.5 py-0.5"
          >
            {project.category}
          </span>
          <a
            href={project.href}
            onclick={handleDetailsClick}
            class="font-label text-label-lg text-light-primary focus-visible:outline-light-primary inline-flex items-center gap-1 rounded-xs hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <span>View details</span>
            <HugeiconsIcon
              icon={ArrowRight02Icon}
              size={16}
              className="shrink-0 transition-transform duration-150 ease-state-change group-hover:translate-x-1"
            />
          </a>
        </footer>
      {/if}
    </div>
  </div>

  <footer
    class={cn(
      'pt-3 border-t border-dashed border-light-outline-variant/70 flex items-center justify-between gap-4',
      featuredWideOnTablet && 'md:hidden lg:flex',
    )}
  >
    <span
      class="bg-light-surface-container font-mono text-mono-sm text-light-on-surface-variant rounded-full px-2.5 py-0.5"
    >
      {project.category}
    </span>
    <a
      href={project.href}
      onclick={handleDetailsClick}
      class="font-label text-label-lg text-light-primary focus-visible:outline-light-primary inline-flex items-center gap-1 rounded-xs hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <span>View details</span>
      <HugeiconsIcon
        icon={ArrowRight02Icon}
        size={16}
        className="shrink-0 transition-transform duration-150 ease-state-change group-hover:translate-x-1"
      />
    </a>
  </footer>
</Card>
