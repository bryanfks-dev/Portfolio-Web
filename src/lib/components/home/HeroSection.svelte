<script lang="ts">
  import {
    ArrowRight02Icon,
    CommandLineIcon,
    Mail01Icon,
  } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';

  import { SocialLink } from '#lib/components/ui/social-link';
  import { TapeAccent } from '#lib/components/ui/tape-accent';
  import { UnderlinedText } from '#lib/components/ui/underlined-text';
  import { Badge } from '#lib/components/ui/badge';
  import { Button } from '#lib/components/ui/button';
  import type { SocialLinkItem } from '#lib/data/site';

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
        <Badge>
          <HugeiconsIcon
            icon={CommandLineIcon}
            size={14}
            className="shrink-0"
          />
          <span>Build · Ship · Repeat</span>
        </Badge>
        <span
          class="border-light-outline-variant text-mono-sm text-light-on-surface-variant inline-flex items-center rounded-sm border border-dashed px-2.5 py-1 font-mono"
        >
          {specialty}
        </span>
      </div>
      <h1
        class="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface max-w-4xl text-balance"
      >
        <span class="text-light-primary">{headlineHighlight}</span>
        {headlineParts.before}{#if headlineParts.underlined}
          <UnderlinedText size="lg">{headlineParts.underlined}</UnderlinedText>
        {/if}{headlineParts.after}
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
          class="border-light-outline-variant/80 relative h-24 w-22 -rotate-3 rounded-tl-2xl rounded-tr-md rounded-br-2xl rounded-bl-md border-2 object-cover shadow-[4px_4px_0px_0px_rgba(128,96,0,0.25)]"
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
            class="border-light-outline-variant/80 ease-surface-enter relative h-52 w-48 -rotate-3 rounded-tl-3xl rounded-tr-lg rounded-br-3xl rounded-bl-lg border-2 object-cover shadow-[6px_6px_0px_0px_rgba(128,96,0,0.28)] transition-all duration-240 group-hover:scale-[1.03] group-hover:rotate-0 lg:h-64 lg:w-56"
          />
          <TapeAccent
            class="bg-light-on-primary-container/55 ease-surface-enter -top-2.5 left-1/2 h-4 w-14 -translate-x-1/2 -rotate-3 backdrop-blur-[1px] transition-transform duration-240 group-hover:-translate-y-0.5 group-hover:rotate-0 lg:w-16"
          />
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
            <TapeAccent
              class="bg-light-on-primary-container/45 -top-1.5 left-3.5 h-2.5 w-6 -rotate-6 rounded-[1px]"
            />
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
            <SocialLink
              {social}
              tilt={index % 2 === 0 ? 'left' : 'right'}
            />
          {/each}
        </div>
      </div>
    </div>
  </div>
</section>
