<script lang="ts">
  import { ArrowRight02Icon, Mail01Icon } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';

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
    location,
    specialty,
    headlineHighlight,
    headlineRest,
    name,
    tagline,
    bio,
    portrait,
    portraitAlt,
    email,
    socials,
  }: Props = $props();
</script>

<section class="border-light-outline-variant/40 border-b">
  <div
    class="md:px-gutter-xl mx-auto flex max-w-300 flex-col gap-6 px-5 pt-8 pb-10 md:gap-0 md:pt-10 md:pb-12 lg:pt-14 lg:pb-16"
  >
    <!-- Top Editorial Headline -->
    <div class="md:pb-8 lg:pb-10">
      <p
        class="text-mono-sm text-light-on-surface-variant mb-3 font-mono lg:mb-4"
      >
        {location}
        <span class="text-light-outline mx-1 md:mx-1.5">/</span>
        {specialty}
      </p>
      <h1
        class="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface max-w-4xl text-balance"
      >
        <span class="text-light-primary">{headlineHighlight}</span>
        {headlineRest}
      </h1>
    </div>

    <!-- Mobile Portrait & Identity Row -->
    <div class="flex items-center gap-4 md:hidden">
      <img
        src={portrait}
        alt={portraitAlt}
        class="ring-light-outline-variant/50 size-20 shrink-0 rounded-full object-cover ring-2"
      />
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
        <img
          src={portrait}
          alt={portraitAlt}
          class="ring-light-outline-variant/50 size-36 rounded-full object-cover ring-2 lg:size-48"
        />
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
          <Button href="/about#contact" class="w-full md:w-auto">
            <HugeiconsIcon icon={Mail01Icon} size={16} className="shrink-0" />
            <span>Start a conversation</span>
          </Button>

          <Button
            href="/about#resume"
            variant="secondary"
            class="w-full md:w-auto"
          >
            <span>About &amp; resume</span>
            <HugeiconsIcon
              icon={ArrowRight02Icon}
              size={16}
              className="shrink-0 transition-transform duration-150 ease-state-change group-hover:translate-x-0.5"
            />
          </Button>
        </div>

        <div class="flex flex-wrap items-center gap-4 pt-1 md:gap-5 md:pt-0">
          {#each socials as social (social.id)}
            <a
              href={social.href}
              target={social.external ? '_blank' : undefined}
              rel={social.external ? 'noopener noreferrer' : undefined}
              class={
                social.mono
                  ? 'font-mono text-mono-sm text-light-secondary hover:underline'
                  : 'font-label text-label-lg text-light-on-surface-variant hover:text-light-secondary transition-colors duration-150 ease-state-change'
              }
            >
              {social.label}
            </a>
          {/each}
        </div>
      </div>
    </div>
  </div>
</section>
