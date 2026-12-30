<script lang="ts">
  import ReadingProgress from '#lib/components/layout/reading-progress.svelte';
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
</script>

<ReadingProgress />

<div class="animate-page-enter flex flex-1 flex-col">
  <ProjectDetailHeader {project} />
<ProjectDetailPreview image={project.image} imageAlt={project.imageAlt} />
<ProjectDetailMetadata {project} />
<ProjectDetailBody {project} />
<ProjectDetailPagination
  prevSlug={project.prevSlug}
  prevTitle={project.prevTitle}
  nextSlug={project.nextSlug}
  nextTitle={project.nextTitle}
/>
</div>
