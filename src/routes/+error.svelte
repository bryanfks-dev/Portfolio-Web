<script lang="ts">
  import { page } from '$app/state';

  import NotFoundSection from '#lib/components/error/not-found-section.svelte';
  import ServerErrorSection from '#lib/components/error/server-error-section.svelte';

  const status = $derived(page.status);
  const message = $derived(page.error?.message);
</script>

<svelte:head>
  <title>{status} — Arjun Nair</title>
</svelte:head>

{#if status === 404}
  <NotFoundSection />
{:else}
  <ServerErrorSection {status} {message} />
{/if}
