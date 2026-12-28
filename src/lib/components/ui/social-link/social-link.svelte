<script lang="ts">
  import {
    GithubIcon,
    LinkedinIcon,
    Mail01Icon,
  } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';
  import type { IconSvgElement } from '@hugeicons/svelte';

  import type { SocialLinkItem } from '#lib/data/site';
  import { cn } from '#lib/utils';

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

  const socialIconMap: Record<string, IconSvgElement> = {
    github: GithubIcon,
    linkedin: LinkedinIcon,
  };

  const icon = $derived(socialIconMap[social.id]);
</script>

{#if social.mono}
  <a
    href={social.href}
    class={cn(
      'border-light-primary/50 bg-light-primary/10 font-mono text-mono-sm text-light-primary ease-state-change group inline-flex -rotate-1 items-center gap-1.5 rounded-sm border border-dashed px-2.5 py-1 transition-all duration-150 hover:-translate-y-0.5 hover:rotate-0',
      className,
    )}
  >
    {#if showEmailIcon}
      <HugeiconsIcon
        icon={Mail01Icon}
        size={14}
        className="shrink-0 transition-transform duration-150 ease-state-change group-hover:-rotate-12"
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
      'group inline-flex items-center gap-1.5 font-label text-label-lg text-light-on-surface-variant underline decoration-dashed decoration-light-outline-variant underline-offset-4 hover:text-light-primary hover:decoration-light-primary hover:-translate-y-0.5 transition-all duration-150 ease-state-change',
      tilt === 'left' ? 'hover:-rotate-1' : 'hover:rotate-1',
      className,
    )}
  >
    {#if icon}
      <HugeiconsIcon {icon} size={16} className="shrink-0" />
    {/if}
    <span>{social.label}</span>
    <span
      class="ease-state-change text-xs opacity-65 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      aria-hidden="true"
    >
      ↗
    </span>
  </a>
{/if}
