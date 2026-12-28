<script lang="ts">
  import {
    GithubIcon,
    LinkedinIcon,
    Mail01Icon,
  } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';
  import type { IconSvgElement } from '@hugeicons/svelte';

  import { Button } from '#lib/components/ui/button';
  import type { SocialLinkItem } from '#lib/data/site';
  import { cn } from '#lib/utils';

  interface Props {
    name: string;
    role: string;
    location: string;
    email: string;
    copyright: string;
    mobileCopyright?: string;
    socials: readonly SocialLinkItem[];
  }

  let { name, role, location, email, copyright, socials }: Props = $props();

  const socialIconMap: Record<string, IconSvgElement> = {
    github: GithubIcon,
    linkedin: LinkedinIcon,
  };

  const scrollToTop = (): void => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
</script>

<footer
  class="bg-light-surface-container-lowest/90 border-light-outline-variant/65 border-t border-dashed"
>
  <div
    class="md:px-gutter-xl mx-auto flex max-w-300 flex-col gap-6 px-5 pt-10 pb-28 md:py-12"
  >
    <div
      class="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center"
    >
      <div class="flex items-center gap-3.5">
        <span
          class="bg-light-primary border-light-on-surface/20 text-light-on-primary font-mono text-mono-sm inline-flex size-9 shrink-0 -rotate-3 items-center justify-center rounded-sm border font-semibold shadow-[2px_2px_0px_0px_rgba(115,92,0,0.22)]"
          aria-hidden="true"
        >
          &gt;_
        </span>
        <div class="flex flex-col gap-1">
          <span class="font-headline text-title-md text-light-on-surface">
            {name} · {role}
          </span>
          <span
            class="font-mono text-mono-sm text-light-on-surface-variant"
          >
            {location} · Built with Go, Rust &amp; care
          </span>
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-5">
        {#each socials as social, index (social.id)}
          {#if !social.mono}
            {@const icon = socialIconMap[social.id]}
            <a
              href={social.href}
              target={social.external ? '_blank' : undefined}
              rel={social.external ? 'noopener noreferrer' : undefined}
              class={cn(
                'group inline-flex items-center gap-1.5 font-label text-label-lg text-light-on-surface-variant underline decoration-dashed decoration-light-outline-variant underline-offset-4 hover:text-light-primary hover:decoration-light-primary hover:-translate-y-0.5 transition-all duration-150 ease-state-change',
                index % 2 === 0 ? 'hover:-rotate-1' : 'hover:rotate-1',
              )}
            >
              {#if icon}
                <HugeiconsIcon {icon} size={16} className="shrink-0" />
              {/if}
              <span>{social.label}</span>
              <span
                class="text-xs opacity-65 transition-transform duration-150 ease-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              >
                ↗
              </span>
            </a>
          {/if}
        {/each}

        <Button
          href="mailto:{email}"
          variant="default"
          size="md"
          class="border-light-on-surface/25 -rotate-1 gap-1.5 shadow-[3px_3px_0px_0px_rgba(115,92,0,0.22)] hover:-translate-y-0.5 hover:rotate-0 active:translate-x-px active:translate-y-0.5 active:shadow-none"
        >
          <HugeiconsIcon
            icon={Mail01Icon}
            size={15}
            className="shrink-0 transition-transform duration-150 ease-state-change group-hover:-rotate-12"
          />
          <span>Contact me</span>
        </Button>
      </div>
    </div>

    <div
      class="border-light-outline-variant/65 flex flex-col items-start justify-between gap-3 border-t border-dashed pt-5 sm:flex-row sm:items-center"
    >
      <span class="font-mono text-mono-sm text-light-outline">
        {copyright}
      </span>

      <div class="flex flex-wrap items-center gap-4">
        <a
          href="mailto:{email}"
          class="border-light-primary/45 bg-light-primary/8 font-mono text-mono-sm text-light-primary ease-state-change inline-flex -rotate-1 items-center gap-1.5 rounded-sm border border-dashed px-2.5 py-0.5 transition-transform duration-150 hover:rotate-0"
        >
          {email}
        </a>

        <button
          type="button"
          onclick={scrollToTop}
          class="group font-mono text-mono-sm text-light-on-surface-variant hover:text-light-primary ease-state-change inline-flex cursor-pointer items-center gap-1 transition-colors duration-150"
        >
          <span>Back to top</span>
          <span
            class="ease-state-change transition-transform duration-150 group-hover:-translate-y-0.5"
            aria-hidden="true"
          >
            ↑
          </span>
        </button>
      </div>
    </div>
  </div>
</footer>
