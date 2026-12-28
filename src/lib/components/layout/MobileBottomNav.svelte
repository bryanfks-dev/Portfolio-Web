<script lang="ts">
  import {
    File01Icon,
    Folder01Icon,
    Home01Icon,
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
    work: Home01Icon,
    projects: Folder01Icon,
    about: UserIcon,
    resume: File01Icon,
  };
</script>

<nav
  aria-label="Mobile primary"
  class="bg-light-surface-container-lowest/90 border-light-outline-variant/60 fixed inset-x-5 bottom-4 z-30 mx-auto rounded-full border p-1.5 shadow-lg shadow-black/10 backdrop-blur-xl md:hidden"
>
  <div class="grid grid-cols-4 gap-1">
    {#each links as link (link.id)}
      {@const isCurrent = link.href === activePath}
      {@const icon = iconMap[link.id] ?? Home01Icon}
      <a
        href={link.href}
        aria-current={isCurrent ? 'page' : undefined}
        class={cn(
          'flex flex-col items-center justify-center gap-0.5 py-2 rounded-full transition-colors duration-150 ease-state-change',
          isCurrent
            ? 'bg-light-primary text-light-on-primary shadow-sm'
            : 'text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container/70',
        )}
      >
        <HugeiconsIcon {icon} size={17} />
        <span class="font-label text-label-sm leading-none">
          {link.mobileLabel ?? link.label}
        </span>
      </a>
    {/each}
  </div>
</nav>
