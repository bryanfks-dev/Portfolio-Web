<script lang="ts">
  import {
    ArrowRight02Icon,
    CommandLineIcon,
    GithubIcon,
    LinkedinIcon,
    Mail01Icon,
  } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';
  import type { IconSvgElement } from '@hugeicons/svelte';

  import NavUnderline from '#lib/components/icons/NavUnderline.svelte';
  import { Button } from '#lib/components/ui/button';
  import type { SocialLinkItem } from '#lib/data/site';
  import { cn } from '#lib/utils';

  interface Props {
    location: string;
    specialty: string;
    headlineHighlight: string;
    headlineRest: string;
    name: string;
    tagline: string;
    bio: string;
    portrait: string;
    portraitAlt: string;
    email: string;
    socials: readonly SocialLinkItem[];
  }

  let {
    specialty,
    headlineHighlight,
    headlineRest,
    name,
    tagline,
    bio,
    portrait,
    portraitAlt,
    socials,
  }: Props = $props();

  const socialIconMap: Record<string, IconSvgElement> = {
    github: GithubIcon,
    linkedin: LinkedinIcon,
  };

  const headlineParts = $derived.by(() => {
    const marker = 'reliable APIs';
    const index = headlineRest.indexOf(marker);
    if (index === -1) {
      return { before: headlineRest, underlined: '', after: '' };
    }
    return {
      before: headlineRest.slice(0, index),
      underlined: marker,
      after: headlineRest.slice(index + marker.length),
    };
  });
</script>

<section class="border-light-outline-variant/40 border-b">
  <div
    class="md:px-gutter-xl mx-auto flex max-w-300 flex-col gap-6 px-5 pt-10 pb-12 md:gap-0 md:pt-12 md:pb-14 lg:pt-14 lg:pb-16"
  >
    <!-- Top Editorial Headline -->
    <div class="md:pb-8 lg:pb-10">
      <div class="mb-5 flex flex-wrap items-center gap-3.5">
        <span
          class="border-light-primary/55 bg-light-primary/10 text-light-primary font-mono text-mono-sm inline-flex -rotate-2 items-center gap-1.5 rounded-xs border-2 px-2.5 py-1 tracking-wider uppercase shadow-[2px_2px_0px_0px_rgba(128,96,0,0.18)]"
        >
          <HugeiconsIcon
            icon={CommandLineIcon}
            size={14}
            className="shrink-0"
          />
          <span>Build · Ship · Repeat</span>
        </span>
        <span
          class="border-light-outline-variant font-mono text-mono-sm text-light-on-surface-variant inline-flex items-center rounded-sm border border-dashed px-2.5 py-1"
        >
          {specialty}
        </span>
      </div>
      <h1
        class="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface max-w-4xl text-balance"
      >
        <span class="text-light-primary">{headlineHighlight}</span>
        {headlineParts.before}{#if headlineParts.underlined}<span
            class="relative inline-block"
          >
            {headlineParts.underlined}
            <NavUnderline
              class="text-light-primary/75 absolute -bottom-1.5 left-0 h-3 w-full"
            />
          </span>{/if}{headlineParts.after}
      </h1>
    </div>

    <!-- Mobile Portrait & Identity Row -->
    <div class="flex items-center gap-4 md:hidden">
      <div class="relative inline-block shrink-0">
        <div
          class="bg-light-primary/20 border-light-primary/40 absolute inset-0 rotate-6 rounded-tl-2xl rounded-tr-md rounded-br-2xl rounded-bl-md border"
          aria-hidden="true"
        ></div>
        <img
          src={portrait}
          alt={portraitAlt}
          class="border-light-outline-variant/80 relative size-20 -rotate-3 rounded-tl-2xl rounded-tr-md rounded-br-2xl rounded-bl-md border-2 object-cover shadow-[4px_4px_0px_0px_rgba(128,96,0,0.25)]"
        />
      </div>
      <div class="flex flex-col gap-1">
        <span class="font-headline text-title-md text-light-on-surface">
          {name}
        </span>
        <span class="text-mono-sm text-light-outline font-mono">{tagline}</span>
      </div>
    </div>

    <!-- Tablet & Desktop Masthead Split / Mobile Bio & CTAs -->
    <div
      class="md:gap-gutter-lg lg:gap-gutter-xl grid grid-cols-1 items-center md:grid-cols-12"
    >
      <div class="hidden md:col-span-3 md:block">
        <div class="group relative inline-block">
          <div
            class="bg-light-primary/20 border-light-primary/40 ease-surface-enter absolute inset-0 rotate-6 rounded-tl-3xl rounded-tr-lg rounded-br-3xl rounded-bl-lg border transition-transform duration-240 group-hover:rotate-12"
            aria-hidden="true"
          ></div>
          <img
            src={portrait}
            alt={portraitAlt}
            class="border-light-outline-variant/80 ease-surface-enter relative h-44 w-40 -rotate-3 rounded-tl-3xl rounded-tr-lg rounded-br-3xl rounded-bl-lg border-2 object-cover shadow-[6px_6px_0px_0px_rgba(128,96,0,0.28)] transition-all duration-240 group-hover:scale-[1.03] group-hover:rotate-0 lg:h-52 lg:w-48"
          />
          <span
            class="bg-light-on-primary-container/55 border-light-on-surface/10 pointer-events-none absolute -top-2.5 left-1/2 h-4 w-14 -translate-x-1/2 -rotate-3 rounded-xs border backdrop-blur-[1px]"
            aria-hidden="true"
          ></span>
        </div>
      </div>

      <div class="flex flex-col items-start gap-5 md:col-span-9 lg:gap-6">
        <p
          class="font-body text-body-md md:text-body-lg text-light-on-surface-variant max-w-2xl text-pretty"
        >
          {bio}
        </p>

        <div
          class="md:gap-gutter-md flex w-full flex-col items-stretch gap-3 md:w-auto md:flex-row md:flex-wrap md:items-center"
        >
          <Button
            href="/about#contact"
            class="relative w-full -rotate-1 hover:rotate-0 md:w-auto"
          >
            <span
              class="bg-light-on-primary-container/45 border-light-on-surface/10 pointer-events-none absolute -top-1.5 left-3.5 h-2.5 w-6 -rotate-6 rounded-[1px] border"
              aria-hidden="true"
            ></span>
            <HugeiconsIcon
              icon={Mail01Icon}
              size={16}
              className="shrink-0 transition-transform duration-150 ease-state-change group-hover:-rotate-12"
            />
            <span>Start a conversation</span>
          </Button>

          <Button
            href="/about#resume"
            variant="secondary"
            class="w-full rotate-1 hover:rotate-0 md:w-auto"
          >
            <span>About &amp; resume</span>
            <HugeiconsIcon
              icon={ArrowRight02Icon}
              size={16}
              className="shrink-0 transition-transform duration-150 ease-state-change group-hover:translate-x-1"
            />
          </Button>
        </div>

        <div class="flex flex-wrap items-center gap-5 pt-1">
          {#each socials as social, index (social.id)}
            {#if social.mono}
              <a
                href={social.href}
                class="border-light-primary/50 bg-light-primary/10 font-mono text-mono-sm text-light-primary ease-state-change group inline-flex -rotate-1 items-center gap-1.5 rounded-sm border border-dashed px-2.5 py-1 transition-all duration-150 hover:-translate-y-0.5 hover:rotate-0"
              >
                <HugeiconsIcon
                  icon={Mail01Icon}
                  size={14}
                  className="shrink-0 transition-transform duration-150 ease-state-change group-hover:-rotate-12"
                />
                <span>{social.label}</span>
              </a>
            {:else}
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
                  class="ease-state-change text-xs opacity-65 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                >
                  ↗
                </span>
              </a>
            {/if}
          {/each}
        </div>
      </div>
    </div>
  </div>
</section>
