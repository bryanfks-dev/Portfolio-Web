<script lang="ts">
  import { HugeiconsIcon } from "@hugeicons/svelte";
  import { File01Icon, Folder01Icon, Home01Icon, UserIcon } from "@hugeicons/core-free-icons";
  import type { IconSvgElement } from "@hugeicons/svelte";
  import type { NavLinkItem } from "#lib/data/home";
  import { cn } from "#lib/utils";

  interface Props {
    links: readonly NavLinkItem[];
    activePath?: string;
  }

  let { links, activePath = "/" }: Props = $props();

  const iconMap: Record<string, IconSvgElement> = {
    work: Home01Icon,
    projects: Folder01Icon,
    about: UserIcon,
    resume: File01Icon,
  };
</script>

<nav
  aria-label="Mobile primary"
  class="md:hidden fixed bottom-4 inset-x-4 z-30 mx-auto max-w-89.5 rounded-full bg-light-surface-container-lowest/90 backdrop-blur-xl border border-light-outline-variant/60 shadow-lg shadow-black/10 p-1.5"
>
  <div class="grid grid-cols-4 gap-1">
    {#each links as link (link.id)}
      {@const isCurrent = link.href === activePath}
      {@const icon = iconMap[link.id] ?? Home01Icon}
      <a
        href={link.href}
        aria-current={isCurrent ? "page" : undefined}
        class={cn(
          "flex flex-col items-center justify-center gap-0.5 py-2 rounded-full transition-colors duration-150 ease-state-change",
          isCurrent
            ? "bg-light-primary text-light-on-primary shadow-sm"
            : "text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container/70",
        )}
      >
        <HugeiconsIcon {icon} size={17} />
        <span class="font-label text-label-sm leading-none">
          {link.mobileLabel ?? link.label}
        </span>
      </a>
    {/each}
  </div>
</nav>
