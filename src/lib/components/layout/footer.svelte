<script lang="ts">
  import { Mail01Icon } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';

  import PeelCorner from '#lib/components/icons/peel-corner.svelte';
  import { Button } from '#lib/components/ui/button';
  import type { SocialLinkItem } from '#lib/types/site';
  import { SocialLink } from '#lib/components/ui/social-link';
  import { TerminalBadge } from '#lib/components/ui/terminal-badge';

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

  const scrollToTop = (): void => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
</script>

<footer class="relative w-full">
  <div
    class="relative w-full filter-[drop-shadow(0_-2px_0_rgba(var(--shadow-tint),0.08))] dark:filter-[drop-shadow(0_-2px_0_rgba(var(--shadow-tint),0.12))]"
  >
    <div
      class="bg-surface-container-lowest/95 dark:bg-surface-container-low/95 border-outline-variant/65 dark:border-outline/25 relative w-full border-t-2 border-dashed"
      style:clip-path="polygon(0 0, 100% 0, 100% calc(100% - 40px), calc(100% - 40px) 100%, 0 100%)"
    >
      <div
        class="px-gutter-lg lg:px-page-margin max-w-page mx-auto flex flex-col gap-6 pt-10 pb-28 md:py-12"
      >
        <div
          class="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center"
        >
          <div class="flex items-center gap-3.5">
            <TerminalBadge size="md" />
            <div class="flex flex-col gap-1">
              <span class="font-headline text-title-md text-on-surface">
                {name} · {role}
              </span>
              <span class="text-mono-sm text-on-surface-variant font-mono">
                {location} · Built with Go, Rust &amp; care
              </span>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-5">
            {#each socials as social, index (social.id)}
              {#if !social.mono}
                <SocialLink
                  {social}
                  tilt={index % 2 === 0 ? 'left' : 'right'}
                  class="ease-state-change [&_svg]:ease-state-change [&>span:last-child]:ease-state-change transition-all duration-150 [&_svg]:transition-transform [&_svg]:duration-150 [&>span:last-child]:transition-transform [&>span:last-child]:duration-150"
                />
              {/if}
            {/each}

            <Button
              href="mailto:{email}"
              variant="default"
              size="md"
              class="border-on-surface/25 ease-state-change -rotate-1 gap-1.5 shadow-[3px_3px_0px_0px_rgba(var(--shadow-tint),0.22)] transition-all duration-150 hover:-translate-y-0.5 hover:rotate-0 active:translate-x-px active:translate-y-0.5 active:shadow-none"
            >
              <HugeiconsIcon
                icon={Mail01Icon}
                size={15}
                class="ease-state-change shrink-0 transition-transform duration-150 group-hover:-rotate-12"
              />
              <span>Contact me</span>
            </Button>
          </div>
        </div>

        <div
          class="border-outline-variant/65 dark:border-outline/25 flex flex-col items-start justify-between gap-3 border-t border-dashed pt-5 sm:flex-row sm:items-center"
        >
          <span class="text-mono-sm text-outline font-mono">
            {copyright}
          </span>

          <div class="flex flex-wrap items-center gap-4">
            <a
              href="mailto:{email}"
              class="border-primary/45 bg-primary/8 text-mono-sm text-primary ease-state-change inline-flex -rotate-1 items-center gap-1.5 rounded-sm border border-dashed px-2.5 py-0.5 font-mono transition-transform duration-150 hover:rotate-0"
            >
              {email}
            </a>

            <Button
              variant="ghost"
              size="sm"
              onclick={scrollToTop}
              class="text-mono-sm text-on-surface-variant hover:text-primary ease-state-change h-auto gap-1 px-0 py-0 font-mono transition-colors duration-150 hover:bg-transparent"
            >
              <span>Back to top</span>
              <span
                class="ease-state-change transition-transform duration-150 group-hover:-translate-y-0.5"
                aria-hidden="true"
              >
                ↑
              </span>
            </Button>
          </div>
        </div>
      </div>
    </div>
    <PeelCorner size="lg" />
  </div>
</footer>
