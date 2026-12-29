<script lang="ts">
  import { Mail01Icon } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';

  import { Button } from '#lib/components/ui/button';
  import type { NavLinkItem } from '#lib/data/site';
  import { THEME_OPTIONS, type ThemeMode } from '#lib/types/theme';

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

  let selectedTheme = $state<ThemeMode>('light');

  const selectTheme = (mode: ThemeMode): void => {
    selectedTheme = mode;
  };
</script>

<header
  class="bg-light-surface-container/80 hero-motif sticky top-0 z-30 backdrop-blur-sm"
>
  <div
    class="md:px-gutter-xl mx-auto flex h-16 max-w-300 items-center justify-between gap-3 px-5 sm:gap-6 md:grid md:h-18 md:grid-cols-[1fr_auto_1fr] lg:h-20"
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
        class="border-light-primary/45 text-label-lg rotate-1 gap-1.5 shadow-[2px_3px_0px_0px_rgba(115,92,0,0.18)] hover:-translate-y-0.5 hover:rotate-0 active:translate-x-px active:translate-y-0.5 active:shadow-none sm:gap-2 sm:px-5 sm:py-2.5"
      >
        <HugeiconsIcon
          icon={Mail01Icon}
          size={16}
          class="shrink-0 transition-transform duration-150 ease-state-change group-hover:-rotate-12"
        />
        <span>Get in touch</span>
      </Button>
    </div>
  </div>
</header>
