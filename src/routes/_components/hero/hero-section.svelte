<script lang="ts">
  import {
    ArrowRight02Icon,
    CommandLineIcon,
    Mail01Icon,
  } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';

  import type { Picture } from 'vite-imagetools';

  import { PortraitFrame } from '#lib/components/features/portrait';
  import { Button } from '#lib/components/ui/button';
  import { HighlightedText } from '#lib/components/ui/highlighted-text';
  import { SocialLink } from '#lib/components/ui/social-link';
  import { TapeAccent } from '#lib/components/ui/tape-accent';
  import type { SocialLinkItem } from '#lib/types/site';
  import type { HeroNote } from '#lib/types/work';

  import HeroNoteCard from './hero-note-card.svelte';

  interface Props {
    location: string;
    headlineHighlight: string;
    headlineRest: string;
    name: string;
    bio: string;
    portrait: Picture;
    hoverPortraits?: readonly Picture[];
    portraitAlt: string;
    socials: readonly SocialLinkItem[];
    note: HeroNote;
  }

  let {
    location,
    headlineHighlight,
    headlineRest,
    name,
    bio,
    portrait,
    hoverPortraits = [],
    portraitAlt,
    socials,
    note,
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

<section class="border-outline-variant/40 border-b">
  <div class="px-gutter-lg lg:px-page-margin max-w-page mx-auto pt-14 pb-16">
    <!-- Top Editorial Headline -->
    <div class="pb-10">
      <div class="mb-5">
        <HighlightedText
          variant="marker"
          class="text-mono-sm text-primary font-mono tracking-wider tabular-nums"
        >
          <span class="inline-flex items-center gap-1.5">
            <HugeiconsIcon icon={CommandLineIcon} size={14} class="shrink-0" />
            <span>Build, Ship, Repeat</span>
          </span>
        </HighlightedText>
      </div>
      <h1
        class="font-display text-display-lg-mobile lg:text-display-lg text-on-surface max-w-4xl text-balance"
      >
        <span class="text-primary">{headlineHighlight}</span>
        {headlineParts.before}{#if headlineParts.underlined}
          <HighlightedText size="lg">
            {headlineParts.underlined}
          </HighlightedText>
        {/if}{headlineParts.after}
      </h1>
    </div>

    <!-- Bottom Editorial Masthead Split -->
    <div class="gap-gutter-xl grid grid-cols-1 items-center lg:grid-cols-12">
      <div
        class="gap-gutter-lg sm:gap-gutter-xl flex items-center lg:col-span-3 lg:block"
      >
        <PortraitFrame
          src={portrait}
          hoverSrcs={hoverPortraits}
          alt={portraitAlt}
        />
        <HeroNoteCard
          {name}
          {location}
          experience={note.experience}
          stack={note.stack}
          availability={note.availability}
          class="lg:hidden"
        />
      </div>

      <div class="flex flex-col items-start gap-6 lg:col-span-9">
        <p
          class="font-body text-body-lg text-on-surface-variant max-w-2xl text-pretty"
        >
          {bio}
        </p>

        <div class="gap-gutter-md flex flex-wrap items-center">
          <Button
            href="/about#contact"
            class="ease-state-change relative -rotate-1 transition-all duration-150 hover:rotate-0"
          >
            <TapeAccent
              class="bg-on-primary-container/80 border-on-surface/20 dark:bg-inverse-surface/75 dark:border-on-primary/35 -top-1.5 left-3.5 z-10 h-2.5 w-6 -rotate-6 rounded-[1px] backdrop-blur-[1px]"
            />
            <HugeiconsIcon
              icon={Mail01Icon}
              size={16}
              class="ease-state-change shrink-0 transition-transform duration-150 group-hover:-rotate-12"
            />
            <span>Start a conversation</span>
          </Button>

          <Button
            href="/about#resume"
            variant="secondary"
            class="ease-state-change rotate-1 transition-all duration-150 hover:rotate-0"
          >
            <span>About &amp; resume</span>
            <HugeiconsIcon
              icon={ArrowRight02Icon}
              size={16}
              class="ease-state-change shrink-0 transition-transform duration-150 group-hover:translate-x-1"
            />
          </Button>
        </div>

        <div class="flex flex-wrap items-center gap-5 pt-1">
          {#each socials as social, index (social.id)}
            <SocialLink
              {social}
              tilt={index % 2 === 0 ? 'left' : 'right'}
              class="ease-state-change [&_svg]:ease-state-change [&>span:last-child]:ease-state-change transition-all duration-150 [&_svg]:transition-transform [&_svg]:duration-150 [&>span:last-child]:transition-transform [&>span:last-child]:duration-150"
            />
          {/each}
        </div>
      </div>
    </div>
  </div>
</section>
