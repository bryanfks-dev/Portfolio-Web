<script lang="ts">
  import { createNavIndicatorCrossfade } from '#lib/components/layout/nav-indicator-transition';
  import type { NavLinkItem } from '#lib/types/site';

  import NavbarLinkItem from './navbar-link-item.svelte';

  interface Props {
    links: readonly NavLinkItem[];
    activePath?: string;
  }

  let { links, activePath = '/' }: Props = $props();

  const [send, receive] = createNavIndicatorCrossfade();
</script>

<nav
  aria-label="Primary"
  class="hidden items-center gap-5 justify-self-center md:flex lg:gap-8"
>
  {#each links as link (link.id)}
    <NavbarLinkItem
      {link}
      isCurrent={link.href === activePath}
      {send}
      {receive}
    />
  {/each}
</nav>
