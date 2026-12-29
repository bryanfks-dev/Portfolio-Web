<script lang="ts">
  import '../lib/styles/global.css';
  import { page } from '$app/state';

  import favicon from '#lib/assets/favicon.svg';
  import BackgroundStationery from '#lib/components/layout/background-stationery.svelte';
  import Footer from '#lib/components/layout/footer.svelte';
  import MobileBottomNav from '#lib/components/layout/mobile-bottom-nav.svelte';
  import { Navbar } from '#lib/components/layout/navbar';
  import { NAV_LINKS, SITE_PROFILE, SOCIAL_LINKS } from '#lib/data/site';
  import { setThemeContext } from '#lib/hooks/theme-context.svelte';

  import type { LayoutProps } from './$types';

  let { children }: LayoutProps = $props();

  setThemeContext();

  const activePath = $derived(page.url.pathname);
</script>

<svelte:head>
  <meta name="application-name" content="My Portfolio" />
  <meta name="author" content="Bryan Fernando Kurniawan Suhartono" />
  <meta name="robots" content="index,follow" />
  <link rel="icon" href={favicon} type="image/svg+xml" />
</svelte:head>

<div class="flex min-h-screen flex-col">
  <Navbar
    brand={SITE_PROFILE.brand}
    links={NAV_LINKS}
    {activePath}
    contactHref="mailto:{SITE_PROFILE.email}"
  />

  <main
    class="bg-surface-container/75 hero-motif relative flex flex-1 flex-col overflow-x-clip"
  >
    <BackgroundStationery />
    <div class="relative z-10 flex flex-1 flex-col">
      {@render children()}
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
