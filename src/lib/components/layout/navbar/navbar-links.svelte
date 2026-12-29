<script lang="ts">
  import NavUnderline from '#lib/components/icons/nav-underline.svelte';
  import type { NavLinkItem } from '#lib/data/site';
  import { cn } from '#lib/utils';

  interface Props {
    links: readonly NavLinkItem[];
    activePath?: string;
  }

  let { links, activePath = '/' }: Props = $props();
</script>

<nav
  aria-label="Primary"
  class="hidden items-center gap-5 justify-self-center md:flex lg:gap-8"
>
  {#each links as link (link.id)}
    {@const isCurrent = link.href === activePath}
    <a
      href={link.href}
      aria-current={isCurrent ? 'page' : undefined}
      target={link.external ? '_blank' : undefined}
      rel={link.external ? 'noopener noreferrer' : undefined}
      class={cn(
        'font-label text-label-lg ease-state-change py-1 whitespace-nowrap transition-all duration-150',
        isCurrent
          ? 'text-light-primary relative font-medium'
          : 'text-light-on-surface-variant hover:text-light-on-surface hover:-translate-y-0.5',
      )}
    >
      {#if link.tabletLabel}
        <span class="lg:hidden">{link.tabletLabel}</span>
        <span class="hidden lg:inline">{link.label}</span>
      {:else}
        {link.label}
      {/if}
      {#if isCurrent}
        <NavUnderline
          class="text-light-primary/75 absolute -bottom-0.5 left-0 h-1.5 w-full"
        />
      {/if}
    </a>
  {/each}
</nav>
