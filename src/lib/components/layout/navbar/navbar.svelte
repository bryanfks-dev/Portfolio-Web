<script lang="ts">
  import { Mail01Icon } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';

  import { Button } from '#lib/components/ui/button';
  import { THEME_OPTIONS } from '#lib/data/theme';
  import { getThemeContext } from '#lib/hooks/theme-context.svelte';
  import type { NavLinkItem } from '#lib/types/site';
  import type { ThemeMode } from '#lib/types/theme';

  import NavbarBrand from './navbar-brand.svelte';
  import NavbarLinks from './navbar-links.svelte';
  import ThemePickerPopup from './theme-picker-popup.svelte';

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

  const theme = getThemeContext();
  const selectedTheme = $derived(theme.current);

  const selectTheme = (mode: ThemeMode): void => {
    theme.setTheme(mode);
  };
</script>

<header
  class="bg-surface-container/80 hero-motif border-outline-variant/65 dark:border-outline-variant/60 sticky top-0 z-30 border-b-2 border-dashed backdrop-blur-sm"
>
  <div
    class="px-gutter-lg lg:px-page-margin max-w-page mx-auto flex h-16 items-center justify-between gap-3 sm:gap-6 md:grid md:h-20 md:grid-cols-[1fr_auto_1fr]"
  >
    <NavbarBrand {brand} />

    <NavbarLinks {links} {activePath} />

    <div class="flex shrink-0 items-center gap-2 justify-self-end sm:gap-3.5">
      <ThemePickerPopup
        options={THEME_OPTIONS}
        {selectedTheme}
        onSelect={selectTheme}
      />

      <Button
        href={contactHref}
        variant="soft"
        size="sm"
        class="border-primary/45 text-label-lg ease-state-change rotate-1 gap-1.5 shadow-[2px_3px_0px_0px_rgba(var(--shadow-tint),0.18)] transition-all duration-150 hover:-translate-y-0.5 hover:rotate-0 active:translate-x-px active:translate-y-0.5 active:shadow-none sm:gap-2 sm:px-5 sm:py-2.5"
      >
        <HugeiconsIcon
          icon={Mail01Icon}
          size={16}
          class="ease-state-change shrink-0 transition-transform duration-150 group-hover:-rotate-12"
        />
        <span>Get in touch</span>
      </Button>
    </div>
  </div>
</header>
