<script lang="ts">
  import {
    Briefcase01Icon,
    CodeFolderIcon,
    File01Icon,
    UserIcon,
  } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';
  import type { IconSvgElement } from '@hugeicons/svelte';

  import type { NavLinkItem } from '#lib/data/site';
  import { cn } from '#lib/utils';

  interface Props {
    links: readonly NavLinkItem[];
    activePath?: string;
  }

  let { links, activePath = '/' }: Props = $props();

  const iconMap: Record<string, IconSvgElement> = {
    work: Briefcase01Icon,
    projects: CodeFolderIcon,
    about: UserIcon,
    resume: File01Icon,
  };
</script>

<nav
  aria-label="Mobile primary"
  class="bg-surface-container-lowest/95 border-on-surface/15 fixed inset-x-6 bottom-3 z-40 rounded-md border-2 shadow-[4px_4px_0px_0px_rgba(var(--shadow-tint),0.18)] backdrop-blur-md md:hidden"
>
  <div class="flex items-center justify-around gap-2 px-3 py-2">
    {#each links as link (link.id)}
      {@const isCurrent = link.href === activePath}
      {@const icon = iconMap[link.id] ?? Briefcase01Icon}
      <a
        href={link.href}
        aria-current={isCurrent ? 'page' : undefined}
        aria-label={link.label}
        title={link.label}
        target={link.external ? '_blank' : undefined}
        rel={link.external ? 'noopener noreferrer' : undefined}
        class={cn(
          'ease-state-change focus-visible:outline-primary inline-flex h-10 w-11 cursor-pointer items-center justify-center rounded-xs focus-visible:outline-2 focus-visible:outline-offset-2',
          isCurrent
            ? 'bg-on-primary-container/30 border-on-surface/15 text-primary dark:bg-primary/15 dark:border-primary/35 -rotate-2 border shadow-[2px_2px_0px_0px_rgba(var(--shadow-tint),0.12)] transition-transform duration-150'
            : 'text-on-surface-variant hover:text-primary transition-all duration-150 hover:-translate-y-0.5',
        )}
      >
        <HugeiconsIcon {icon} size={20} class="shrink-0" />
      </a>
    {/each}
  </div>
</nav>
