<script lang="ts">
  import { HugeiconsIcon } from "@hugeicons/svelte";
  import { ArrowRight02Icon, Cancel01Icon } from "@hugeicons/core-free-icons";
  import { Button } from "#lib/components/ui/button";
  import { Card } from "#lib/components/ui/card";
  import type { ProjectItem } from "#lib/data/home";
  import ProjectCard from "./ProjectCard.svelte";

  interface Props {
    projects: readonly ProjectItem[];
  }

  let { projects }: Props = $props();

  let selectedProject = $state<ProjectItem | null>(null);
  let drawerRef = $state<HTMLDivElement | null>(null);

  function openProjectNotes(project: ProjectItem): void {
    selectedProject = project;
    queueMicrotask(() => {
      drawerRef?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }

  function closeProjectNotes(): void {
    selectedProject = null;
  }
</script>

<section id="projects" class="max-w-300 mx-auto px-5 md:px-gutter-xl py-10 md:py-12 lg:py-16">
  <div
    class="flex flex-col md:flex-row md:items-end justify-between gap-3 md:gap-gutter-md mb-6 md:mb-8 lg:mb-10"
  >
    <div class="flex flex-col gap-1 md:gap-1.5 lg:gap-2">
      <h2 class="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
        Projects
      </h2>
      <p
        class="font-body text-body-md text-light-on-surface-variant max-w-md lg:max-w-xl text-balance"
      >
        Selected backend services, developer tools, and open-source work.
      </p>
    </div>

    <Button href="/projects" variant="secondary" class="self-start md:self-auto">
      <span>View all projects</span>
      <HugeiconsIcon
        icon={ArrowRight02Icon}
        size={16}
        className="shrink-0 transition-transform duration-150 ease-state-change group-hover:translate-x-0.5"
      />
    </Button>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 lg:gap-6 items-stretch">
    {#each projects as project, index (project.id)}
      <ProjectCard {project} featuredWideOnTablet={index === 2} onSelectNotes={openProjectNotes} />
    {/each}
  </div>

  {#if selectedProject}
    <Card bind:ref={drawerRef} id="architecture-drawer" class="mt-6 p-6">
      <div class="flex items-start justify-between gap-4 mb-3">
        <div>
          <span class="font-mono text-mono-sm text-light-secondary">PROJECT NOTES</span>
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
      <p class="font-body text-body-md text-light-on-surface-variant max-w-prose mb-4">
        {selectedProject.notesBody}
      </p>
      <div
        class="font-mono text-mono-md text-light-on-surface bg-light-surface-container rounded-sm p-4"
      >
        {selectedProject.notesMetrics}
      </div>
    </Card>
  {/if}
</section>
