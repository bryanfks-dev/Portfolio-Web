<script lang="ts">
  import { Cancel01Icon } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';

  import ProjectCard from '#lib/components/features/projects/project-card.svelte';
  import ReadingProgress from '#lib/components/layout/reading-progress.svelte';
  import { Badge } from '#lib/components/ui/badge';
  import { Button } from '#lib/components/ui/button';
  import { Card } from '#lib/components/ui/card';
  import { UnderlinedText } from '#lib/components/ui/underlined-text';
  import {
    ALL_PROJECTS,
    PROJECT_FILTERS,
    type ProjectCategoryId,
    type ProjectItem,
  } from '#lib/data/projects';
  import { cn } from '#lib/utils';

  let activeFilter = $state<ProjectCategoryId>('all');
  let selectedProject = $state<ProjectItem | null>(null);
  let drawerRef = $state<HTMLElement | null>(null);

  const pinVariants = ['left', 'center', 'right'] as const;

  const filteredProjects = $derived.by(() => {
    if (activeFilter === 'all') return ALL_PROJECTS;
    return ALL_PROJECTS.filter(
      (project) => project.filterCategory === activeFilter,
    );
  });

  const getCategoryCount = (categoryId: ProjectCategoryId): number => {
    if (categoryId === 'all') return ALL_PROJECTS.length;
    return ALL_PROJECTS.filter(
      (project) => project.filterCategory === categoryId,
    ).length;
  };

  const selectFilter = (categoryId: ProjectCategoryId): void => {
    activeFilter = categoryId;
  };

  const closeProjectNotes = (): void => {
    selectedProject = null;
  };
</script>

<ReadingProgress />

<!-- Page Header -->
<section class="border-outline-variant/40 border-b">
  <div
    class="md:px-gutter-xl lg:pt-section max-w-page mx-auto px-5 pt-10 pb-10 md:pt-12 md:pb-12"
  >
    <div class="flex max-w-2xl flex-col gap-4">
      <div class="flex flex-wrap items-center gap-3.5">
        <Badge>&gt;_ Ship Log</Badge>
        <span
          class="border-outline-variant font-mono text-mono-sm text-on-surface-variant inline-flex items-center rounded-sm border border-dashed px-2.5 py-1"
        >
          Open Source &amp; Production
        </span>
      </div>
      <h1
        class="font-display text-display-lg-mobile lg:text-display-lg text-on-surface"
      >
        All <UnderlinedText size="lg">Projects</UnderlinedText>
      </h1>
      <p
        class="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty"
      >
        Backend services, developer tools, and open-source libraries built in
        Go, Rust, and SQL.
      </p>
    </div>
  </div>
</section>

<!-- Projects Grid -->
<section
  class="md:px-gutter-xl max-w-page mx-auto w-full px-5 py-10 md:py-12 lg:py-16"
>
  <!-- Segmented Category Filter -->
  <div
    class="bg-surface-container-lowest/90 border-outline-variant/70 mb-8 flex w-full flex-wrap items-center gap-1.5 rounded-xs border border-dashed p-1.5 sm:inline-flex sm:w-auto sm:gap-2 sm:p-2 lg:mb-10"
    role="tablist"
    aria-label="Filter projects by category"
  >
    {#each PROJECT_FILTERS as filter (filter.id)}
      {@const isActive = activeFilter === filter.id}
      <Button
        variant="ghost"
        role="tab"
        aria-selected={isActive}
        onclick={() => selectFilter(filter.id)}
        class={cn(
          'rounded-[2px] px-3.5 py-2 whitespace-nowrap',
          isActive
            ? 'bg-on-primary-container/30 border-on-surface/20 text-on-surface hover:bg-on-primary-container/30 dark:bg-primary/15 dark:border-primary/40 dark:hover:bg-primary/15 hover:text-on-surface -rotate-1 shadow-[2px_2px_0px_0px_rgba(var(--shadow-tint),0.16)]'
            : 'border-transparent bg-transparent text-on-surface-variant hover:bg-surface-container/60 hover:text-on-surface',
        )}
      >
        <span>{filter.label}</span>
        <span
          class={cn(
            'rounded-[2px] px-1.5 py-0.5 font-mono text-mono-sm tabular-nums',
            isActive
              ? 'bg-secondary-container text-on-secondary-container'
              : 'bg-surface-container text-outline',
          )}
        >
          {getCategoryCount(filter.id)}
        </span>
      </Button>
    {/each}
  </div>

  <div
    class="grid grid-cols-1 items-stretch gap-6 pt-2 md:grid-cols-2 lg:grid-cols-3 lg:gap-8"
  >
    {#each filteredProjects as project, index (project.id)}
      <ProjectCard
        {project}
        pinVariant={pinVariants[index % pinVariants.length]}
        tiltIndex={index}
      />
    {/each}
  </div>

  {#if selectedProject}
    <Card
      bind:ref={drawerRef}
      id="architecture-drawer"
      class="mt-6 [filter:drop-shadow(4px_4px_0px_rgba(var(--shadow-tint),0.14))] dark:[filter:drop-shadow(4px_4px_0px_rgba(var(--shadow-tint),0.22))]"
      surfaceClass="p-6"
    >
      <div class="mb-3 flex items-start justify-between gap-4">
        <div>
          <span class="text-mono-sm text-secondary font-mono">
            PROJECT NOTES
          </span>
          <h2 class="font-headline text-headline-md text-on-surface">
            {selectedProject.title}
          </h2>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onclick={closeProjectNotes}
          aria-label="Close project notes"
          class="bg-surface-container hover:bg-surface-container-high hover:text-on-surface"
        >
          <HugeiconsIcon icon={Cancel01Icon} size={16} />
        </Button>
      </div>
      <p
        class="font-body text-body-md text-on-surface-variant mb-4 max-w-prose"
      >
        {selectedProject.notesBody}
      </p>
      <div
        class="text-mono-md text-on-surface bg-surface-container rounded-sm p-4 font-mono"
      >
        {selectedProject.notesMetrics}
      </div>
    </Card>
  {/if}
</section>
