<script lang="ts">
  import ProjectCard from '#lib/components/features/projects/project-card.svelte';
  import ReadingProgress from '#lib/components/layout/reading-progress.svelte';
  import { HighlightedText } from '#lib/components/ui/highlighted-text';
  import * as Tabs from '#lib/components/ui/tabs';
  import { ALL_PROJECTS, PROJECT_FILTERS } from '#lib/data/projects';
  import type { ProjectCategoryId } from '#lib/types/projects';

  import ProjectFilterTab from './project-filter-tab.svelte';

  let activeFilter = $state<ProjectCategoryId>('all');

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

  const visibleFilters = $derived(
    PROJECT_FILTERS.map((filter) => ({
      ...filter,
      count: getCategoryCount(filter.id),
    })).filter((filter) => filter.count > 0),
  );
</script>

<ReadingProgress />

<section
  class="animate-page-enter px-gutter-lg lg:px-page-margin lg:pt-section max-w-page mx-auto w-full pt-10 pb-12 md:pt-12 lg:pb-16"
>
  <div class="mb-8 flex max-w-2xl flex-col gap-4 md:mb-10">
    <HighlightedText
      variant="marker"
      class="text-mono-sm text-primary self-start font-mono tracking-wider tabular-nums"
    >
      &gt;_ Ship Log
    </HighlightedText>
    <h1
      class="font-display text-display-lg-mobile lg:text-display-lg text-on-surface"
    >
      All
      <HighlightedText variant="squiggle" size="lg">Projects</HighlightedText>
    </h1>
    <p
      class="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty"
    >
      Systems, developer tools, infrastructure setups, and client projects I've
      built and taken to production.
    </p>
  </div>

  <Tabs.Root bind:value={activeFilter}>
    <Tabs.List
      aria-label="Filter projects by category"
      class="ease-state-change mb-8 transition-all duration-150 lg:mb-10"
    >
      {#each visibleFilters as filter (filter.id)}
        <ProjectFilterTab
          value={filter.id}
          label={filter.label}
          count={filter.count}
          active={activeFilter === filter.id}
        />
      {/each}
    </Tabs.List>

    <Tabs.Content value={activeFilter}>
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
    </Tabs.Content>
  </Tabs.Root>
</section>
