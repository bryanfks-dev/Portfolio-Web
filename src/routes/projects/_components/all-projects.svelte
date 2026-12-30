<script lang="ts">
  import ProjectCard from '#lib/components/features/projects/project-card.svelte';
  import ProjectNotesCard from '#lib/components/features/projects/project-notes-card.svelte';
  import ReadingProgress from '#lib/components/layout/reading-progress.svelte';
  import { Badge } from '#lib/components/ui/badge';
  import { HighlightedText } from '#lib/components/ui/highlighted-text';
  import { ALL_PROJECTS, PROJECT_FILTERS } from '#lib/data/projects';
  import type { ProjectCategoryId, ProjectItem } from '#lib/types/projects';

  import ProjectFilterTab from './project-filter-tab.svelte';

  let activeFilter = $state<ProjectCategoryId>('all');
  let selectedProject = $state<ProjectItem | null>(null);

  const pinVariants = ['left', 'center', 'right'] as const;

  const filteredProjects = $derived.by(() => {
    if (activeFilter === 'all') {
      return ALL_PROJECTS;
    }

    return ALL_PROJECTS.filter(
      (project) => project.filterCategory === activeFilter,
    );
  });

  const getCategoryCount = (categoryId: ProjectCategoryId): number => {
    if (categoryId === 'all') {
      return ALL_PROJECTS.length;
    }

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

<section
  class="animate-page-enter px-gutter-lg lg:px-page-margin lg:pt-section max-w-page mx-auto w-full pt-10 pb-12 md:pt-12 lg:pb-16"
>
  <div class="mb-8 flex max-w-2xl flex-col gap-4 md:mb-10">
    <div class="flex flex-wrap items-center gap-3.5">
      <HighlightedText
        variant="marker"
        class="text-mono-sm text-primary font-mono tracking-wider uppercase tabular-nums"
      >
        &gt;_ Ship Log
      </HighlightedText>
      <Badge variant="dashed" tilt="none">Open Source &amp; Production</Badge>
    </div>
    <h1
      class="font-display text-display-lg-mobile lg:text-display-lg text-on-surface"
    >
      All
      <HighlightedText variant="squiggle" size="lg">Projects</HighlightedText>
    </h1>
    <p
      class="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty"
    >
      Backend services, developer tools, and open-source libraries built in Go,
      Rust, and SQL.
    </p>
  </div>

  <div
    class="bg-surface-container-lowest/90 border-outline-variant/70 dark:border-outline/25 mb-8 flex w-full flex-wrap items-center gap-1.5 rounded-xs border border-dashed p-1.5 sm:inline-flex sm:w-auto sm:gap-2 sm:p-2 lg:mb-10"
    role="tablist"
    aria-label="Filter projects by category"
  >
    {#each PROJECT_FILTERS as filter (filter.id)}
      <ProjectFilterTab
        label={filter.label}
        count={getCategoryCount(filter.id)}
        active={activeFilter === filter.id}
        onclick={() => selectFilter(filter.id)}
      />
    {/each}
  </div>

  <div
    class="grid grid-cols-1 items-stretch gap-6 pt-2 md:grid-cols-2 lg:grid-cols-3 lg:gap-8"
  >
    {#each filteredProjects as project, index (project.id)}
      <div class="animate-card-enter h-full" style:--stagger-index={index}>
        <ProjectCard
          {project}
          pinVariant={pinVariants[index % pinVariants.length]}
          tiltIndex={index}
        />
      </div>
    {/each}
  </div>

  {#if selectedProject}
    <ProjectNotesCard
      project={selectedProject}
      headingTag="h2"
      onClose={closeProjectNotes}
    />
  {/if}
</section>
