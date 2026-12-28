<script lang="ts">
  import { HugeiconsIcon } from "@hugeicons/svelte";
  import { ArrowRight02Icon, Mail01Icon } from "@hugeicons/core-free-icons";
  import { Button } from "#lib/components/ui/button";
  import type { SocialLinkItem } from "#lib/data/home";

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

<section class="border-b border-light-outline-variant/40">
  <div
    class="max-w-300 mx-auto px-5 md:px-gutter-xl pt-8 pb-10 md:pt-10 md:pb-12 lg:pt-14 lg:pb-16 flex flex-col gap-6 md:gap-0"
  >
    <!-- Top Editorial Headline -->
    <div class="md:pb-8 lg:pb-10">
      <p class="font-mono text-mono-sm text-light-on-surface-variant mb-3 lg:mb-4">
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
    <div class="flex md:hidden items-center gap-4">
      <img
        src={portrait}
        alt={portraitAlt}
        class="size-20 object-cover rounded-full ring-2 ring-light-outline-variant/50 shrink-0"
      />
      <div class="flex flex-col gap-1">
        <span class="font-headline text-title-md text-light-on-surface">{name}</span>
        <span class="font-mono text-mono-sm text-light-outline">{tagline}</span>
      </div>
    </div>

    <!-- Tablet & Desktop Masthead Split / Mobile Bio & CTAs -->
    <div class="grid grid-cols-1 md:grid-cols-12 md:gap-gutter-lg lg:gap-gutter-xl items-center">
      <div class="hidden md:block md:col-span-3">
        <img
          src={portrait}
          alt={portraitAlt}
          class="size-36 lg:size-48 object-cover rounded-full ring-2 ring-light-outline-variant/50"
        />
      </div>

      <div class="md:col-span-9 flex flex-col items-start gap-5 lg:gap-6">
        <p
          class="font-body text-body-md md:text-body-lg text-light-on-surface-variant max-w-2xl text-pretty"
        >
          {bio}
        </p>

        <div
          class="w-full md:w-auto flex flex-col md:flex-row md:flex-wrap items-stretch md:items-center gap-3 md:gap-gutter-md"
        >
          <Button href="/about#contact" class="w-full md:w-auto">
            <HugeiconsIcon icon={Mail01Icon} size={16} className="shrink-0" />
            <span>Start a conversation</span>
          </Button>

          <Button href="/about#resume" variant="secondary" class="w-full md:w-auto">
            <span>About &amp; resume</span>
            <HugeiconsIcon
              icon={ArrowRight02Icon}
              size={16}
              className="shrink-0 transition-transform duration-150 ease-state-change group-hover:translate-x-0.5"
            />
          </Button>
        </div>

        <div class="flex flex-wrap items-center gap-4 md:gap-5 pt-1 md:pt-0">
          {#each socials as social (social.id)}
            <a
              href={social.href}
              target={social.external ? "_blank" : undefined}
              rel={social.external ? "noopener noreferrer" : undefined}
              class={
                social.mono
                  ? "font-mono text-mono-sm text-light-secondary hover:underline"
                  : "font-label text-label-lg text-light-on-surface-variant hover:text-light-secondary transition-colors duration-150 ease-state-change"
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
