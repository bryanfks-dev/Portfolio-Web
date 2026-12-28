<script lang="ts">
  import { HugeiconsIcon } from "@hugeicons/svelte";
  import { Mail01Icon, Moon02Icon, Sun01Icon } from "@hugeicons/core-free-icons";
  import { Button } from "#lib/components/ui/button";
  import type { NavLinkItem } from "#lib/data/home";
  import { THEME_OPTIONS, type ThemeMode } from "#lib/types/theme";
  import { cn } from "#lib/utils";

  interface Props {
    brand: string;
    links: readonly NavLinkItem[];
    activePath?: string;
    contactHref?: string;
  }

  let {
    brand,
    links,
    activePath = "/",
    contactHref = "mailto:arjun@nair.systems",
  }: Props = $props();

  let isThemeMenuOpen = $state(false);
  let selectedTheme = $state<ThemeMode>("light");
  let pickerRef = $state<HTMLDivElement | null>(null);

  function toggleThemeMenu(event: MouseEvent): void {
    event.stopPropagation();
    isThemeMenuOpen = !isThemeMenuOpen;
  }

  function selectTheme(mode: ThemeMode): void {
    selectedTheme = mode;
    isThemeMenuOpen = false;
  }

  $effect(() => {
    if (!isThemeMenuOpen) return;

    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Node) || !pickerRef) return;
      if (!pickerRef.contains(target)) {
        isThemeMenuOpen = false;
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      isThemeMenuOpen = false;
    };

    document.addEventListener("click", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("click", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  });
</script>

<header
  class="sticky top-0 z-30 bg-light-surface-container/75 backdrop-blur-md hero-motif border-b border-light-outline-variant/30 lg:border-b-0"
>
  <div
    class="max-w-300 mx-auto px-5 md:px-gutter-xl h-16 md:h-20 lg:h-24 flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] gap-3 md:gap-4 lg:gap-6"
  >
    <a
      href="/"
      class="inline-flex items-center justify-self-start shrink-0 rounded-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
    >
      <span
        class="font-headline text-title-lg text-light-on-surface tracking-tight"
      >
        {brand}
      </span>
    </a>

    <nav
      aria-label="Primary"
      class="hidden md:flex items-center justify-self-center gap-5 lg:gap-8"
    >
      {#each links as link (link.id)}
        {@const isCurrent = link.href === activePath}
        <a
          href={link.href}
          aria-current={isCurrent ? "page" : undefined}
          target={link.external ? "_blank" : undefined}
          rel={link.external ? "noopener noreferrer" : undefined}
          class={cn(
            "py-1.5 border-b-2 font-label text-label-lg whitespace-nowrap transition-colors duration-150 ease-state-change",
            isCurrent
              ? "border-light-primary text-light-primary"
              : "border-transparent text-light-on-surface-variant hover:text-light-on-surface",
          )}
        >
          {#if link.tabletLabel}
            <span class="lg:hidden">{link.tabletLabel}</span>
            <span class="hidden lg:inline">{link.label}</span>
          {:else}
            {link.label}
          {/if}
        </a>
      {/each}
    </nav>

    <div
      class="flex items-center justify-self-end gap-2 md:gap-3 lg:gap-4 shrink-0"
    >
      <div class="relative" data-theme-picker bind:this={pickerRef}>
        <Button
          variant="ghost"
          size="icon"
          onclick={toggleThemeMenu}
          aria-haspopup="listbox"
          aria-expanded={isThemeMenuOpen}
          aria-label="Select theme"
          class="rounded-xs"
        >
          {#if selectedTheme === "dark"}
            <HugeiconsIcon icon={Moon02Icon} size={20} className="shrink-0 text-light-primary" />
          {:else}
            <HugeiconsIcon icon={Sun01Icon} size={20} className="shrink-0 text-light-primary" />
          {/if}
        </Button>

        {#if isThemeMenuOpen}
          <div
            role="listbox"
            aria-label="Themes"
            class="absolute right-0 top-full mt-2 w-48 bg-light-surface-container-lowest rounded-card p-2 flex flex-col gap-1 shadow-[0_16px_40px_rgba(0,0,0,0.45)] z-50"
          >
            {#each THEME_OPTIONS as option (option.id)}
              {@const isSelected = selectedTheme === option.id}
              <button
                type="button"
                role="option"
                aria-selected={isSelected}
                onclick={() => selectTheme(option.id)}
                class={cn(
                  "w-full flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-xs font-label text-label-sm transition-colors duration-150 ease-state-change cursor-pointer",
                  isSelected
                    ? "bg-light-secondary-container text-light-on-secondary-container"
                    : "text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface",
                )}
              >
                <span class="flex items-center gap-2.5">
                  {#if option.id === "dark"}
                    <HugeiconsIcon
                      icon={Moon02Icon}
                      size={16}
                      className="shrink-0 text-light-on-surface-variant"
                    />
                  {:else}
                    <HugeiconsIcon
                      icon={Sun01Icon}
                      size={16}
                      className="shrink-0 text-light-primary"
                    />
                  {/if}
                  <span>{option.label}</span>
                </span>
                <span class="font-mono text-mono-sm">{option.code}</span>
              </button>
            {/each}
          </div>
        {/if}
      </div>

      <Button
        href={contactHref}
        variant="soft"
        size="sm"
        class="md:px-4 md:py-2 md:text-label-lg md:gap-2 lg:px-5 lg:py-2.5"
      >
        <HugeiconsIcon icon={Mail01Icon} size={16} className="shrink-0" />
        <span>Get in touch</span>
      </Button>
    </div>
  </div>
</header>
