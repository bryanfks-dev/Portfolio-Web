<script lang="ts">
  import SeoHead from '#lib/components/layout/seo-head.svelte';

  import type { PageProps } from './$types';
  import AboutAndContact from './_components/about-and-contact.svelte';

  let { data }: PageProps = $props();
</script>

<SeoHead
  title="About & Contact"
  description="Background, engineering philosophy, 2+ years of experience, resume, and contact details for Bryan Fernando Kurniawan Suhartono, a software engineer based in Jakarta, Indonesia."
/>

<AboutAndContact contactForm={data.form} />
