<script lang="ts">
  import ReadingProgress from '#lib/components/layout/reading-progress.svelte';
  import { ALL_PROJECTS } from '#lib/data/projects';
  import type { ProjectItem } from '#lib/types/projects';

  import ProjectDetailBody from './project-detail-body.svelte';
  import ProjectDetailHeader from './project-detail-header.svelte';
  import ProjectDetailMetadata from './project-detail-metadata.svelte';
  import ProjectDetailPagination from './project-detail-pagination.svelte';
  import ProjectDetailPreview from './project-detail-preview.svelte';

  interface Props {
    project: ProjectItem;
  }

  let { project }: Props = $props();

  const adjacentProjects = $derived.by(() => {
    if (ALL_PROJECTS.length <= 1) {
      return null;
    }

    const currentIndex = ALL_PROJECTS.findIndex(
      (item) => item.slug === project.slug,
    );
    if (currentIndex === -1) {
      return null;
    }

    const prevIndex =
      (currentIndex - 1 + ALL_PROJECTS.length) % ALL_PROJECTS.length;
    const nextIndex = (currentIndex + 1) % ALL_PROJECTS.length;
    const prev = ALL_PROJECTS[prevIndex];
    const next = ALL_PROJECTS[nextIndex];

    return {
      prevSlug: prev.slug,
      prevTitle: `${prev.title} — ${prev.stack.join(' · ')}`,
      nextSlug: next.slug,
      nextTitle: `${next.title} — ${next.stack.join(' · ')}`,
    };
  });
</script>

<ReadingProgress />

<div class="animate-page-enter flex flex-1 flex-col">
  <ProjectDetailHeader {project} />
  <ProjectDetailPreview image={project.image} imageAlt={project.imageAlt} />
  <ProjectDetailMetadata {project} />
  <ProjectDetailBody {project} />
  {#if adjacentProjects}
    <ProjectDetailPagination
      prevSlug={adjacentProjects.prevSlug}
      prevTitle={adjacentProjects.prevTitle}
      nextSlug={adjacentProjects.nextSlug}
      nextTitle={adjacentProjects.nextTitle}
    />
  {/if}
</div>
