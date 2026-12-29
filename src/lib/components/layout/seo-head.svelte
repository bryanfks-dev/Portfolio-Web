<script lang="ts">
  import { page } from '$app/state';

  import { SITE_PROFILE } from '#lib/data/site';

  interface Props {
    title?: string;
    description: string;
    imageSrc?: string;
    imageAlt?: string;
  }

  let {
    title,
    description,
    imageSrc = SITE_PROFILE.portrait.img.src,
    imageAlt = SITE_PROFILE.portraitAlt,
  }: Props = $props();

  const fullTitle = $derived(
    title
      ? `${title} — ${SITE_PROFILE.name}`
      : `${SITE_PROFILE.name} — ${SITE_PROFILE.role}`,
  );
  const imageUrl = $derived(new URL(imageSrc, page.url.origin).href);
</script>

<svelte:head>
  <title>{fullTitle}</title>
  <meta name="description" content={description} />
  <meta property="og:title" content={fullTitle} />
  <meta property="og:description" content={description} />
  <meta property="og:image" content={imageUrl} />
  <meta property="og:image:alt" content={imageAlt} />
  <meta name="twitter:title" content={fullTitle} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={imageUrl} />
  <meta name="twitter:image:alt" content={imageAlt} />
</svelte:head>
