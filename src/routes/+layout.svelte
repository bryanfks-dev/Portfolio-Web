<script lang="ts">
	import "../lib/styles/global.css";
	import favicon from "#lib/assets/favicon.svg";
	import { page } from "$app/state";
	import { NAV_LINKS, SITE_PROFILE, SOCIAL_LINKS } from "#lib/data/home";
	import Navbar from "#lib/components/layout/Navbar.svelte";
	import Footer from "#lib/components/layout/Footer.svelte";
	import MobileBottomNav from "#lib/components/layout/MobileBottomNav.svelte";
	import type { LayoutProps } from "./$types";

	let { children }: LayoutProps = $props();

	const activePath = $derived(page.url.pathname);
</script>

<svelte:head>
	<meta name="application-name" content="My Portfolio" />
	<meta name="author" content="Bryan Fernando Kurniawan Suhartono" />
	<meta name="robots" content="index,follow" />
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="min-h-screen flex flex-col">
	<Navbar
		brand={SITE_PROFILE.brand}
		links={NAV_LINKS}
		{activePath}
		contactHref="mailto:{SITE_PROFILE.email}"
	/>

	<main class="flex-1 flex flex-col bg-light-surface-container/75 hero-motif">
		{@render children()}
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
