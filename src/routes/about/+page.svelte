<script lang="ts">
  import type { PageProps } from './$types';
  import AboutAndContact from './_components/about-and-contact.svelte';

  let { data }: PageProps = $props();
</script>

<svelte:head>
  <title>About &amp; Contact — Arjun Nair</title>
  <meta
    name="description"
    content="Background, engineering philosophy, experience, resume, and contact details for Arjun Nair, backend software engineer."
  />
  <meta property="og:title" content="About &amp; Contact — Arjun Nair" />
  <meta
    property="og:description"
    content="Background, engineering philosophy, experience, resume, and contact details for Arjun Nair, backend software engineer."
  />
</svelte:head>

<AboutAndContact contactForm={data.form} />
