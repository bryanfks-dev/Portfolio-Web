<script lang="ts">
  import NavUnderline from '#lib/components/icons/nav-underline.svelte';
  import type { createNavIndicatorCrossfade } from '#lib/components/layout/nav-indicator-transition';
  import type { NavLinkItem } from '#lib/types/site';
  import { cn } from '#lib/utils';

  type CrossfadePair = ReturnType<typeof createNavIndicatorCrossfade>;

  interface Props {
    link: NavLinkItem;
    isCurrent?: boolean;
    send: CrossfadePair[0];
    receive: CrossfadePair[1];
  }

  let { link, isCurrent = false, send, receive }: Props = $props();
</script>

<a
  href={link.href}
  aria-current={isCurrent ? 'page' : undefined}
  target={link.external ? '_blank' : undefined}
  rel={link.external ? 'noopener noreferrer' : undefined}
  class={cn(
    'font-label text-label-lg ease-state-change py-1 whitespace-nowrap transition-all duration-150 active:scale-95',
    isCurrent
      ? 'text-primary font-medium'
      : 'text-on-surface-variant hover:text-on-surface hover:-translate-y-0.5',
  )}
>
  <span class="relative inline-block">
    <span class="relative z-10">
      {#if link.tabletLabel}
        <span class="lg:hidden">{link.tabletLabel}</span>
        <span class="hidden lg:inline">{link.label}</span>
      {:else}
        {link.label}
      {/if}
    </span>
    {#if isCurrent}
      <span
        aria-hidden="true"
        in:receive={{ key: 'desktop-nav-highlight' }}
        out:send={{ key: 'desktop-nav-highlight' }}
        class="pointer-events-none absolute -inset-x-1.5 inset-y-0 -rotate-1"
      >
        <NavUnderline
          variant="marker"
          class="text-on-primary-container/55 dark:text-primary/22 h-full w-full"
        />
      </span>
    {/if}
  </span>
</a>
