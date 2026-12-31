<script lang="ts">
  import { ArrowRight02Icon } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';

  import PushPin from '#lib/components/icons/push-pin.svelte';
  import * as Card from '#lib/components/ui/card';
  import { SketchSeparator } from '#lib/components/ui/sketch-mark';
  import type { ProjectItem } from '#lib/types/projects';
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
    if (!onSelectNotes) {
      return;
    }
    event.preventDefault();
    onSelectNotes(project);
  };
</script>

<Card.Root
  as="article"
  class={cn(
    'group h-full filter-[drop-shadow(6px_6px_0px_rgba(var(--shadow-tint),0.18))] dark:filter-[drop-shadow(6px_6px_0px_rgba(var(--shadow-tint),0.28))] transition-all duration-240 ease-surface-enter hover:rotate-0 hover:-translate-y-2 hover:filter-[drop-shadow(9px_9px_0px_rgba(var(--shadow-tint),0.34))] dark:hover:filter-[drop-shadow(9px_9px_0px_rgba(var(--shadow-tint),0.46))]',
    tiltClass,
    featuredWideOnTablet && 'md:col-span-2 lg:col-span-1',
  )}
  surfaceClass={cn(
    'p-5 pt-6 justify-between gap-4',
    featuredWideOnTablet &&
      'md:grid md:grid-cols-12 md:gap-5 md:items-center lg:flex lg:flex-col lg:items-stretch',
  )}
>
  {#snippet accent()}
    <PushPin
      variant={pinVariant}
      class="ease-state-change pointer-events-none absolute -top-2.5 left-1/2 z-20 -translate-x-1/2 transition-transform duration-150 group-hover:scale-110"
    />
  {/snippet}

  <div
    class={cn(
      'flex flex-col gap-3.5',
      featuredWideOnTablet && 'md:contents lg:flex lg:flex-col lg:gap-3.5',
    )}
  >
    <div
      class={cn(
        'relative overflow-hidden rounded-[2px] border border-on-surface/10',
        featuredWideOnTablet && 'md:col-span-5',
      )}
    >
      <enhanced:img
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
        <Card.Header class="gap-x-3 gap-y-1">
          <Card.Title class="font-headline text-title-lg text-on-surface">
            <h3>{project.title}</h3>
          </Card.Title>
          <Card.Description class="text-mono-sm text-outline font-mono">
            {#each project.stack as item, index (item)}
              {#if index > 0}
                <SketchSeparator />
              {/if}
              {item}
            {/each}
          </Card.Description>
          <Card.Action
            class="text-mono-sm text-primary shrink-0 font-mono tabular-nums"
          >
            {project.year}
          </Card.Action>
        </Card.Header>

        <Card.Content>
          <p
            class="font-body text-body-md text-on-surface-variant line-clamp-5 text-pretty"
          >
            {project.summary}
          </p>
        </Card.Content>
      </div>

      {#if featuredWideOnTablet}
        <Card.Footer
          class="border-outline-variant/70 dark:border-outline/25 hidden justify-between gap-4 border-t border-dashed pt-3 md:flex lg:hidden"
        >
          <span
            class="bg-surface-container dark:bg-surface-container-high dark:border-outline-variant/70 text-mono-sm text-on-surface-variant rounded-full border border-transparent px-2.5 py-0.5 font-mono"
          >
            {project.category}
          </span>
          <a
            href={project.href}
            onclick={handleDetailsClick}
            class="font-label text-label-lg text-primary focus-visible:outline-primary inline-flex items-center gap-1 rounded-xs hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <span>View details</span>
            <HugeiconsIcon
              icon={ArrowRight02Icon}
              size={16}
              class="ease-state-change shrink-0 transition-transform duration-150 group-hover:translate-x-1"
            />
          </a>
        </Card.Footer>
      {/if}
    </div>
  </div>

  <Card.Footer
    class={cn(
      'border-outline-variant/70 dark:border-outline/25 justify-between gap-4 border-t border-dashed pt-3',
      featuredWideOnTablet && 'md:hidden lg:flex',
    )}
  >
    <span
      class="bg-surface-container dark:bg-surface-container-high dark:border-outline-variant/70 text-mono-sm text-on-surface-variant rounded-full border border-transparent px-2.5 py-0.5 font-mono"
    >
      {project.category}
    </span>
    <a
      href={project.href}
      onclick={handleDetailsClick}
      class="font-label text-label-lg text-primary focus-visible:outline-primary inline-flex items-center gap-1 rounded-xs hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <span>View details</span>
      <HugeiconsIcon
        icon={ArrowRight02Icon}
        size={16}
        class="ease-state-change shrink-0 transition-transform duration-150 group-hover:translate-x-1"
      />
    </a>
  </Card.Footer>
</Card.Root>
