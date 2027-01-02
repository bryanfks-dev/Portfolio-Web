<script lang="ts">
  import '../lib/styles/global.css';
  import { browser, dev } from '$app/env';
  import { page } from '$app/state';
  import { inject, pageview } from '@vercel/analytics';

  import favicon from '#lib/assets/favicon.svg';
  import BackgroundStationery from '#lib/components/layout/background-stationery.svelte';
  import Footer from '#lib/components/layout/footer.svelte';
  import { MobileBottomNav } from '#lib/components/layout/mobile-bottom-nav';
  import { Navbar } from '#lib/components/layout/navbar';
  import { NAV_LINKS, SITE_PROFILE, SOCIAL_LINKS } from '#lib/data/site';
  import { setThemeContext } from '#lib/hooks/theme-context.svelte';

  import type { LayoutProps } from './$types';

  if (browser) {
    inject({
      mode: dev ? 'development' : 'production',
      disableAutoTrack: true,
      framework: 'sveltekit',
    });
  }

  $effect(() => {
    if (!browser || !page.route.id) {
      return;
    }

    pageview({ route: page.route.id, path: page.url.pathname });
  });

  let { children }: LayoutProps = $props();

  setThemeContext();

  const activePath = $derived(page.url.pathname);
  const canonicalUrl = $derived(`${page.url.origin}${page.url.pathname}`);
</script>

<svelte:head>
  <meta name="application-name" content={SITE_PROFILE.name} />
  <meta name="author" content="Bryan Fernando Kurniawan Suhartono" />
  <meta name="robots" content="index,follow" />
  <meta
    name="theme-color"
    media="(prefers-color-scheme: light)"
    content="#f8f7f4"
  />
  <meta
    name="theme-color"
    media="(prefers-color-scheme: dark)"
    content="#070a10"
  />
  <link rel="canonical" href={canonicalUrl} />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content={SITE_PROFILE.name} />
  <meta property="og:locale" content="en_US" />
  <meta property="og:url" content={canonicalUrl} />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="icon" href={favicon} type="image/svg+xml" />
</svelte:head>

<div class="flex min-h-screen flex-col">
  <Navbar
    brand={SITE_PROFILE.brand}
    links={NAV_LINKS}
    {activePath}
    contactHref="/about#contact"
  />

  <main
    class="bg-surface-container/75 hero-motif relative flex flex-1 flex-col overflow-x-clip"
  >
    <BackgroundStationery />
    <div class="relative z-10 flex flex-1 flex-col">
      {#key activePath}
        {@render children()}
      {/key}
    </div>
  </main>

  <Footer
    name={SITE_PROFILE.name}
    role={SITE_PROFILE.role}
    location={SITE_PROFILE.location}
    email={SITE_PROFILE.email}
    copyright={SITE_PROFILE.copyright}
    mobileCopyright={SITE_PROFILE.mobileCopyright}
    socials={SOCIAL_LINKS}
  />

  <MobileBottomNav links={NAV_LINKS} {activePath} />
</div>
