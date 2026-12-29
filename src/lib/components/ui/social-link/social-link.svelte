<script lang="ts">
  import {
    GithubIcon,
    LinkedinIcon,
    Mail01Icon,
  } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';
  import type { IconSvgElement } from '@hugeicons/svelte';

  import { cn } from '#lib/utils';
  import type { SocialLinkId, SocialLinkItem } from '#lib/types/site';

  export interface SocialLinkProps {
    social: SocialLinkItem;
    tilt?: 'left' | 'right';
    showEmailIcon?: boolean;
    class?: string;
  }

  let {
    social,
    tilt = 'left',
    showEmailIcon = true,
    class: className,
  }: SocialLinkProps = $props();

  const socialIconMap: Partial<Record<SocialLinkId, IconSvgElement>> = {
    github: GithubIcon,
    linkedin: LinkedinIcon,
  };

  const icon = $derived(socialIconMap[social.id]);
</script>

{#if social.mono}
  <a
    href={social.href}
    class={cn(
      'border-primary/50 bg-primary/10 font-mono text-mono-sm text-primary group inline-flex -rotate-1 items-center gap-1.5 rounded-sm border border-dashed px-2.5 py-1 hover:-translate-y-0.5 hover:rotate-0',
      className,
    )}
  >
    {#if showEmailIcon}
      <HugeiconsIcon
        icon={Mail01Icon}
        size={14}
        class="shrink-0 group-hover:-rotate-12"
      />
    {/if}
    <span>{social.label}</span>
  </a>
{:else}
  <a
    href={social.href}
    target={social.external ? '_blank' : undefined}
    rel={social.external ? 'noopener noreferrer' : undefined}
    class={cn(
      'group inline-flex items-center gap-1.5 font-label text-label-lg text-on-surface-variant underline decoration-dashed decoration-outline-variant underline-offset-4 hover:text-primary hover:decoration-primary hover:-translate-y-0.5',
      tilt === 'left' ? 'hover:-rotate-1' : 'hover:rotate-1',
      className,
    )}
  >
    {#if icon}
      <HugeiconsIcon {icon} size={16} class="shrink-0" />
    {/if}
    <span>{social.label}</span>
    <span
      class="text-xs opacity-65 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      aria-hidden="true"
    >
      ↗
    </span>
  </a>
{/if}
