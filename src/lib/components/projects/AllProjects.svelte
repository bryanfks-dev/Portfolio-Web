<script lang="ts">
  import { Cancel01Icon } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';

  import ProjectCard from '#lib/components/home/ProjectCard.svelte';
  import ReadingProgress from '#lib/components/layout/ReadingProgress.svelte';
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
<section class="border-light-outline-variant/40 border-b">
  <div
    class="md:px-gutter-xl lg:pt-section mx-auto max-w-300 px-5 pt-10 pb-10 md:pt-12 md:pb-12"
  >
    <div class="flex max-w-2xl flex-col gap-4">
      <div class="flex flex-wrap items-center gap-3.5">
        <Badge>&gt;_ Ship Log</Badge>
        <span
          class="border-light-outline-variant font-mono text-mono-sm text-light-on-surface-variant inline-flex items-center rounded-sm border border-dashed px-2.5 py-1"
        >
          Open Source &amp; Production
        </span>
      </div>
      <h1
        class="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface"
      >
        All <UnderlinedText size="lg">Projects</UnderlinedText>
      </h1>
      <p
        class="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty"
      >
        Backend services, developer tools, and open-source libraries built in
        Go, Rust, and SQL.
      </p>
    </div>
  </div>
</section>

<!-- Projects Grid -->
<section
  class="md:px-gutter-xl mx-auto w-full max-w-300 px-5 py-12 lg:py-16"
>
  <!-- Segmented Category Filter -->
  <div
    class="bg-light-surface-container-lowest/90 border-light-outline-variant/70 mb-10 inline-flex flex-wrap items-center gap-2 rounded-md border border-dashed p-2"
    role="tablist"
    aria-label="Filter projects by category"
  >
    {#each PROJECT_FILTERS as filter (filter.id)}
      {@const isActive = activeFilter === filter.id}
      <button
        type="button"
        role="tab"
        aria-selected={isActive}
        onclick={() => selectFilter(filter.id)}
        class={cn(
          'px-3.5 py-2 rounded-sm border font-label text-label-lg whitespace-nowrap inline-flex items-center gap-2 transition-all duration-150 ease-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer',
          isActive
            ? 'bg-light-on-primary-container/30 border-light-on-surface/20 text-light-on-surface shadow-[2px_2px_0px_0px_rgba(115,92,0,0.16)] -rotate-1'
            : 'bg-transparent border-transparent text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container/60',
        )}
      >
        <span>{filter.label}</span>
        <span
          class={cn(
            'px-1.5 py-0.5 rounded-xs font-mono text-mono-sm tabular-nums',
            isActive
              ? 'bg-light-secondary-container text-light-on-secondary-container'
              : 'bg-light-surface-container text-light-outline',
          )}
        >
          {getCategoryCount(filter.id)}
        </span>
      </button>
    {/each}
  </div>

  <div
    class="grid grid-cols-1 items-stretch gap-8 pt-2 md:grid-cols-2 lg:grid-cols-3"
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
    <Card bind:ref={drawerRef} id="architecture-drawer" class="mt-6 p-6">
      <div class="mb-3 flex items-start justify-between gap-4">
        <div>
          <span class="text-mono-sm text-light-secondary font-mono">
            PROJECT NOTES
          </span>
          <h2 class="font-headline text-headline-md text-light-on-surface">
            {selectedProject.title}
          </h2>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onclick={closeProjectNotes}
          aria-label="Close project notes"
          class="bg-light-surface-container hover:bg-light-surface-container-high hover:text-light-on-surface"
        >
          <HugeiconsIcon icon={Cancel01Icon} size={16} />
        </Button>
      </div>
      <p
        class="font-body text-body-md text-light-on-surface-variant mb-4 max-w-prose"
      >
        {selectedProject.notesBody}
      </p>
      <div
        class="text-mono-md text-light-on-surface bg-light-surface-container rounded-sm p-4 font-mono"
      >
        {selectedProject.notesMetrics}
      </div>
    </Card>
  {/if}
</section>
