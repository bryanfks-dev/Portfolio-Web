<script lang="ts">
  import SeoHead from '#lib/components/layout/seo-head.svelte';

  import type { PageProps } from './$types';
  import { ProjectDetail } from './_components/project-detail';

  let { data }: PageProps = $props();
</script>

<SeoHead
  title={data.project.title}
  description={data.project.summary}
  imageSrc={data.project.image.img.src}
  imageAlt={data.project.imageAlt}
/>

<ProjectDetail project={data.project} />
