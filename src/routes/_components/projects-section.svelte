<script lang="ts">
  import { ArrowRight02Icon, Cancel01Icon } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';

  import { UnderlinedText } from '#lib/components/ui/underlined-text';
  import { Button } from '#lib/components/ui/button';
  import { Card } from '#lib/components/ui/card';
  import type { ProjectItem } from '#lib/data/projects';

  import ProjectCard from '#lib/components/features/projects/project-card.svelte';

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
        <UnderlinedText>Shipped</UnderlinedText>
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
      class="shrink-0 rotate-1 self-start hover:rotate-0 md:self-auto"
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
          <h3 class="font-headline text-headline-md text-on-surface">
            {selectedProject.title}
          </h3>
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
