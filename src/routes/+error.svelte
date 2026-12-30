<script lang="ts">
  import { page } from '$app/state';

  import NotFoundSection from '#lib/components/error/not-found-section.svelte';
  import ServerErrorSection from '#lib/components/error/server-error-section.svelte';
  import { SITE_PROFILE } from '#lib/data/site';

  const status = $derived(page.status);
  const message = $derived(page.error?.message);
</script>

<svelte:head>
  <title>{status} — {SITE_PROFILE.name}</title>
  <meta name="robots" content="noindex,nofollow" />
</svelte:head>

<div class="animate-page-enter flex flex-1 flex-col">
  {#if status === 404}
    <NotFoundSection />
  {:else}
    <ServerErrorSection {status} {message} />
  {/if}
</div>
