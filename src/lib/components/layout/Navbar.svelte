<script lang="ts">
  import {
    Mail01Icon,
    Moon02Icon,
    Sun01Icon,
  } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';

  import { Button } from '#lib/components/ui/button';
  import type { NavLinkItem } from '#lib/data/site';
  import { THEME_OPTIONS, type ThemeMode } from '#lib/types/theme';
  import { cn } from '#lib/utils';

  interface Props {
    brand: string;
    links: readonly NavLinkItem[];
    activePath?: string;
    contactHref?: string;
  }

  let {
    brand,
    links,
    activePath = '/',
    contactHref = 'mailto:arjun@nair.systems',
  }: Props = $props();

  let isThemeMenuOpen = $state(false);
  let selectedTheme = $state<ThemeMode>('light');
  let pickerRef = $state<HTMLDivElement | null>(null);

  const toggleThemeMenu = (event: MouseEvent): void => {
    event.stopPropagation();
    isThemeMenuOpen = !isThemeMenuOpen;
  };

  const selectTheme = (mode: ThemeMode): void => {
    selectedTheme = mode;
    isThemeMenuOpen = false;
  };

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
      if (event.key !== 'Escape') return;
      isThemeMenuOpen = false;
    };

    document.addEventListener('click', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('click', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  });
</script>

<header
  class="bg-light-surface-container/75 hero-motif border-light-outline-variant/75 sticky top-0 z-30 border-b backdrop-blur-md"
>
  <div
    class="md:px-gutter-xl mx-auto flex h-16 max-w-300 items-center justify-between gap-3 px-5 md:grid md:h-18 md:grid-cols-[1fr_auto_1fr] md:gap-4 lg:h-20 lg:gap-6"
  >
    <a
      href="/"
      class="focus-visible:outline-light-primary inline-flex shrink-0 items-center justify-self-start rounded-xs focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <span
        class="font-headline text-title-lg text-light-on-surface tracking-tight"
      >
        {brand}
      </span>
    </a>

    <nav
      aria-label="Primary"
      class="hidden items-center gap-5 justify-self-center md:flex lg:gap-8"
    >
      {#each links as link (link.id)}
        {@const isCurrent = link.href === activePath}
        <a
          href={link.href}
          aria-current={isCurrent ? 'page' : undefined}
          target={link.external ? '_blank' : undefined}
          rel={link.external ? 'noopener noreferrer' : undefined}
          class={cn(
            'py-1.5 border-b-3 font-label text-label-lg whitespace-nowrap transition-colors duration-150 ease-state-change',
            isCurrent
              ? 'border-light-primary text-light-primary'
              : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface',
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
      class="flex shrink-0 items-center gap-2 justify-self-end md:gap-3 lg:gap-4"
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
          {#if selectedTheme === 'dark'}
            <HugeiconsIcon
              icon={Moon02Icon}
              size={20}
              className="shrink-0 text-light-primary"
            />
          {:else}
            <HugeiconsIcon
              icon={Sun01Icon}
              size={20}
              className="shrink-0 text-light-primary"
            />
          {/if}
        </Button>

        {#if isThemeMenuOpen}
          <div
            role="listbox"
            aria-label="Themes"
            class="bg-light-surface-container-lowest rounded-card absolute top-full right-0 z-50 mt-2 flex w-48 flex-col gap-1 p-2 shadow-[0_16px_40px_rgba(0,0,0,0.45)]"
          >
            {#each THEME_OPTIONS as option (option.id)}
              {@const isSelected = selectedTheme === option.id}
              <button
                type="button"
                role="option"
                aria-selected={isSelected}
                onclick={() => selectTheme(option.id)}
                class={cn(
                  'w-full flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-xs font-label text-label-sm transition-colors duration-150 ease-state-change cursor-pointer',
                  isSelected
                    ? 'bg-light-secondary-container text-light-on-secondary-container'
                    : 'text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface',
                )}
              >
                <span class="flex items-center gap-2.5">
                  {#if option.id === 'dark'}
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
                <span class="text-mono-sm font-mono">{option.code}</span>
              </button>
            {/each}
          </div>
        {/if}
      </div>

      <Button
        href={contactHref}
        variant="soft"
        size="sm"
        class="md:text-label-lg md:gap-2 md:px-4 md:py-2 lg:px-5 lg:py-2.5"
      >
        <HugeiconsIcon icon={Mail01Icon} size={16} className="shrink-0" />
        <span>Get in touch</span>
      </Button>
    </div>
  </div>
</header>
