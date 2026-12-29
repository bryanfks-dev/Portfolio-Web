<script lang="ts">
  import ProjectDetail from '#lib/components/projects/project-detail.svelte';

  import type { PageProps } from './$types';

  let { data }: PageProps = $props();
</script>

<svelte:head>
  <title>{data.project.title} — Arjun Nair</title>
  <meta name="description" content={data.project.summary} />
  <meta property="og:title" content={`${data.project.title} — Arjun Nair`} />
  <meta property="og:description" content={data.project.summary} />
</svelte:head>

<ProjectDetail project={data.project} />
