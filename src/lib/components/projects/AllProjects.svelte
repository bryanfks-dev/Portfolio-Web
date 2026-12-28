<script lang="ts">
  import { Cancel01Icon } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';

  import ProjectCard from '#lib/components/home/ProjectCard.svelte';
  import ReadingProgress from '#lib/components/layout/ReadingProgress.svelte';
  import { Button } from '#lib/components/ui/button';
  import { Card } from '#lib/components/ui/card';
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

  const openProjectNotes = (project: ProjectItem): void => {
    selectedProject = project;
    queueMicrotask(() => {
      drawerRef?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  };

  const closeProjectNotes = (): void => {
    selectedProject = null;
  };
</script>

<ReadingProgress />

<!-- Page Header -->
<section class="border-light-outline-variant/40 border-b">
  <div
    class="md:px-gutter-xl lg:pt-section mx-auto max-w-300 px-5 pt-10 pb-10 md:pt-12 md:pb-12 lg:pb-12"
  >
    <div class="flex max-w-2xl flex-col gap-3">
      <h1
        class="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface"
      >
        All Projects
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
<section class="md:px-gutter-xl mx-auto w-full max-w-300 px-5 py-10 md:py-12 lg:py-16">
  <!-- Segmented Category Filter -->
  <div
    class="rounded-card bg-light-surface-container-lowest mb-8 inline-flex flex-wrap items-center gap-1.5 p-1.5"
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
          'px-3.5 py-2 rounded-sm font-label text-label-lg whitespace-nowrap inline-flex items-center gap-2 transition-colors duration-150 ease-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer',
          isActive
            ? 'bg-light-surface-container-high text-light-on-surface'
            : 'bg-transparent text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container/60',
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
    class="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3 lg:gap-6"
  >
    {#each filteredProjects as project (project.id)}
      <ProjectCard {project} />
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
