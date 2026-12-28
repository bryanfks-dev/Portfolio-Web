<script lang="ts">
  import type { SocialLinkItem } from '#lib/data/site';

  interface Props {
    name: string;
    role: string;
    location: string;
    email: string;
    copyright: string;
    mobileCopyright: string;
    socials: readonly SocialLinkItem[];
  }

  let {
    name,
    role,
    location,
    email,
    copyright,
    mobileCopyright,
    socials,
  }: Props = $props();
</script>

<footer
  class="bg-light-surface-container/75 hero-motif border-light-outline-variant/75 border-t"
>
  <!-- Mobile Minimal Footer -->
  <div
    class="flex items-center justify-between gap-3 px-5 pt-4 pb-24 md:hidden"
  >
    <span class="text-mono-sm text-light-outline font-mono">
      {mobileCopyright}
    </span>
    <a
      href="mailto:{email}"
      class="text-mono-sm text-light-on-surface-variant hover:text-light-primary font-mono"
    >
      {email}
    </a>
  </div>

  <!-- Tablet & Desktop Footer -->
  <div
    class="px-gutter-xl mx-auto hidden max-w-300 flex-col gap-6 py-10 md:flex"
  >
    <div class="gap-gutter-md flex items-center justify-between">
      <div class="flex flex-col gap-1">
        <span class="font-headline text-title-md text-light-on-surface">
          {name} · {role}
        </span>
        <span class="text-mono-sm text-light-outline font-mono">
          {location}
        </span>
      </div>
      <div class="gap-gutter-lg flex items-center">
        {#each socials as social (social.id)}
          {#if !social.mono}
            <a
              href={social.href}
              target={social.external ? '_blank' : undefined}
              rel={social.external ? 'noopener noreferrer' : undefined}
              class="font-label text-label-lg text-light-on-surface-variant hover:text-light-secondary ease-state-change transition-colors duration-150"
            >
              {social.label}
            </a>
          {/if}
        {/each}
        <a
          href="mailto:{email}"
          class="font-label text-label-lg text-light-primary hover:underline"
        >
          Contact me
        </a>
      </div>
    </div>

    <div
      class="border-light-outline-variant/30 flex items-center justify-between gap-2 border-t pt-6"
    >
      <span class="text-mono-sm text-light-outline font-mono">{copyright}</span>
      <a
        href="mailto:{email}"
        class="text-mono-sm text-light-on-surface-variant hover:text-light-primary font-mono"
      >
        {email}
      </a>
    </div>
  </div>
</footer>
