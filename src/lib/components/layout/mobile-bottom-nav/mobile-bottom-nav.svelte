<script lang="ts">
  import { createNavIndicatorCrossfade } from '#lib/components/layout/nav-indicator-transition';
  import type { NavLinkItem } from '#lib/types/site';

  import MobileBottomNavItem from './mobile-bottom-nav-item.svelte';

  interface Props {
    links: readonly NavLinkItem[];
    activePath?: string;
  }

  let { links, activePath = '/' }: Props = $props();

  const [send, receive] = createNavIndicatorCrossfade();
</script>

<nav
  aria-label="Mobile primary"
  class="bg-surface-container-lowest/95 border-on-surface/15 fixed inset-x-6 bottom-3 z-40 rounded-md border-2 shadow-[4px_4px_0px_0px_rgba(var(--shadow-tint),0.18)] backdrop-blur-md md:hidden"
>
  <div class="flex items-center justify-around gap-2 px-3 py-2">
    {#each links as link (link.id)}
      <MobileBottomNavItem
        {link}
        isCurrent={link.href === activePath}
        {send}
        {receive}
      />
    {/each}
  </div>
</nav>
