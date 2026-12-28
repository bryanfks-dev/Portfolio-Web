<script lang="ts">
  import { ArrowRight02Icon, Cancel01Icon } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';

  import NavUnderline from '#lib/components/icons/NavUnderline.svelte';
  import { Button } from '#lib/components/ui/button';
  import { Card } from '#lib/components/ui/card';
  import type { ProjectItem } from '#lib/data/projects';

  import ProjectCard from './ProjectCard.svelte';

  interface Props {
    projects: readonly ProjectItem[];
  }

  let { projects }: Props = $props();

  let selectedProject = $state<ProjectItem | null>(null);
  let drawerRef = $state<HTMLDivElement | null>(null);

  const pinVariants = ['left', 'center', 'right'] as const;

  const closeProjectNotes = (): void => {
    selectedProject = null;
  };
</script>

<section
  id="projects"
  class="md:px-gutter-xl mx-auto w-full max-w-300 px-5 py-12 lg:py-16"
>
  <div
    class="md:gap-gutter-md mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end lg:mb-10"
  >
    <div class="flex flex-col gap-2">
      <h2
        class="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface"
      >
        Things I've
        <span class="relative inline-block">
          Shipped
          <NavUnderline
            class="text-light-primary/75 absolute -bottom-1 left-0 h-2.5 w-full"
          />
        </span>
      </h2>
      <p
        class="font-body text-body-md text-light-on-surface-variant max-w-md text-balance lg:max-w-xl"
      >
        Selected backend services, developer tools, and open-source work.
      </p>
    </div>

    <Button
      href="/projects"
      variant="secondary"
      class="shrink-0 self-start rotate-1 hover:rotate-0 md:self-auto"
    >
      <span>View all projects</span>
      <HugeiconsIcon
        icon={ArrowRight02Icon}
        size={16}
        className="shrink-0 transition-transform duration-150 ease-state-change group-hover:translate-x-1"
      />
    </Button>
  </div>

  <div
    class="grid grid-cols-1 items-stretch gap-8 pt-2 md:grid-cols-2 lg:grid-cols-3"
  >
    {#each projects as project, index (project.id)}
      <ProjectCard
        {project}
        featuredWideOnTablet={index === 2}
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
          <h3 class="font-headline text-headline-md text-light-on-surface">
            {selectedProject.title}
          </h3>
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
