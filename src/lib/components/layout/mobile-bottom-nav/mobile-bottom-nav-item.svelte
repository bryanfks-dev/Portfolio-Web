<script lang="ts">
  import {
    Briefcase01Icon,
    CodeFolderIcon,
    File01Icon,
    UserIcon,
  } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';
  import type { IconSvgElement } from '@hugeicons/svelte';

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

  const iconMap: Record<string, IconSvgElement> = {
    work: Briefcase01Icon,
    projects: CodeFolderIcon,
    about: UserIcon,
    resume: File01Icon,
  };

  const icon = $derived(iconMap[link.id] ?? Briefcase01Icon);
</script>

<a
  href={link.href}
  aria-current={isCurrent ? 'page' : undefined}
  aria-label={link.label}
  title={link.label}
  target={link.external ? '_blank' : undefined}
  rel={link.external ? 'noopener noreferrer' : undefined}
  class={cn(
    'ease-state-change focus-visible:outline-primary relative inline-flex h-10 w-11 cursor-pointer items-center justify-center rounded-xs transition-transform duration-150 active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2',
    isCurrent
      ? 'text-primary'
      : 'text-on-surface-variant hover:text-primary hover:-translate-y-0.5',
  )}
>
  {#if isCurrent}
    <span
      aria-hidden="true"
      in:receive={{ key: 'mobile-nav-pill' }}
      out:send={{ key: 'mobile-nav-pill' }}
      class="pointer-events-none absolute -inset-x-0.5 inset-y-1 -rotate-2"
    >
      <NavUnderline
        variant="marker"
        class="text-on-primary-container/55 dark:text-primary/22 h-full w-full"
      />
    </span>
  {/if}

  <HugeiconsIcon
    {icon}
    size={20}
    class={cn(
      'ease-state-change relative z-10 shrink-0 transition-transform duration-200',
      isCurrent && 'scale-110 -rotate-3',
    )}
  />
</a>
