<script lang="ts">
  import type { SocialLinkItem } from "#lib/data/home";

  interface Props {
    name: string;
    role: string;
    location: string;
    email: string;
    copyright: string;
    mobileCopyright: string;
    socials: readonly SocialLinkItem[];
  }

  let { name, role, location, email, copyright, mobileCopyright, socials }: Props = $props();
</script>

<footer class="bg-light-surface-container/75 hero-motif border-t border-light-outline-variant/40">
  <!-- Mobile Minimal Footer -->
  <div class="md:hidden pt-4 pb-24 px-5 flex items-center justify-between gap-3">
    <span class="font-mono text-mono-sm text-light-outline">{mobileCopyright}</span>
    <a
      href="mailto:{email}"
      class="font-mono text-mono-sm text-light-on-surface-variant hover:text-light-primary"
    >
      {email}
    </a>
  </div>

  <!-- Tablet & Desktop Footer -->
  <div class="hidden md:flex max-w-300 mx-auto px-gutter-xl py-10 flex-col gap-6">
    <div class="flex items-center justify-between gap-gutter-md">
      <div class="flex flex-col gap-1">
        <span class="font-headline text-title-md text-light-on-surface">{name} · {role}</span>
        <span class="font-mono text-mono-sm text-light-outline">{location}</span>
      </div>
      <div class="flex items-center gap-gutter-lg">
        {#each socials as social (social.id)}
          {#if !social.mono}
            <a
              href={social.href}
              target={social.external ? "_blank" : undefined}
              rel={social.external ? "noopener noreferrer" : undefined}
              class="font-label text-label-lg text-light-on-surface-variant hover:text-light-secondary transition-colors duration-150 ease-state-change"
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
      class="pt-6 border-t border-light-outline-variant/30 flex items-center justify-between gap-2"
    >
      <span class="font-mono text-mono-sm text-light-outline">{copyright}</span>
      <a
        href="mailto:{email}"
        class="font-mono text-mono-sm text-light-on-surface-variant hover:text-light-primary"
      >
        {email}
      </a>
    </div>
  </div>
</footer>
