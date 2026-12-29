<script lang="ts">
  import { ArrowRight02Icon } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';

  import ProjectCard from '#lib/components/features/projects/project-card.svelte';
  import ProjectNotesCard from '#lib/components/features/projects/project-notes-card.svelte';
  import { Button } from '#lib/components/ui/button';
  import { SketchMark } from '#lib/components/ui/sketch-mark';
  import { UnderlinedText } from '#lib/components/ui/underlined-text';
  import type { ProjectItem } from '#lib/data/projects';

  interface Props {
    projects: readonly ProjectItem[];
  }

  let { projects }: Props = $props();

  let selectedProject = $state<ProjectItem | null>(null);

  const pinVariants = ['left', 'center', 'right'] as const;

  const closeProjectNotes = (): void => {
    selectedProject = null;
  };
</script>

<section
  id="projects"
  class="px-gutter-lg lg:px-page-margin max-w-page mx-auto w-full py-16"
>
  <div
    class="gap-gutter-md mb-10 flex flex-col justify-between sm:flex-row sm:items-end"
  >
    <div class="flex flex-col gap-2">
      <h2
        class="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface"
      >
        Things I've
        <UnderlinedText variant="squiggle">Shipped</UnderlinedText><SketchMark
          variant="exclamation"
          class="ml-1 -translate-y-0.5"
        />
      </h2>
      <p
        class="font-body text-body-md text-on-surface-variant max-w-md text-balance lg:max-w-xl"
      >
        Selected backend services, developer tools, and open-source work.
      </p>
    </div>

    <Button
      href="/projects"
      variant="secondary"
      class="ease-state-change shrink-0 rotate-1 self-start transition-all duration-150 hover:rotate-0 md:self-auto"
    >
      <span>View all projects</span>
      <HugeiconsIcon
        icon={ArrowRight02Icon}
        size={16}
        class="shrink-0 transition-transform duration-150 ease-state-change group-hover:translate-x-1"
      />
    </Button>
  </div>

  <div
    class="grid grid-cols-1 items-stretch gap-8 pt-2 md:grid-cols-3"
  >
    {#each projects as project, index (project.id)}
      <ProjectCard
        {project}
        pinVariant={pinVariants[index % pinVariants.length]}
        tiltIndex={index}
      />
    {/each}
  </div>

  {#if selectedProject}
    <ProjectNotesCard project={selectedProject} onClose={closeProjectNotes} />
  {/if}
</section>
