<script lang="ts">
    import {
        Mail01Icon,
        Moon02Icon,
        Sun01Icon,
    } from "@hugeicons/core-free-icons";
    import { HugeiconsIcon } from "@hugeicons/svelte";

    import NavUnderline from "#lib/components/icons/NavUnderline.svelte";
    import { Button } from "#lib/components/ui/button";
    import type { NavLinkItem } from "#lib/data/site";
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

    const brandParts = $derived.by(() => {
        const dotIndex = brand.indexOf(".");
        if (dotIndex === -1) {
            return { prefix: brand, suffix: "" };
        }
        return {
            prefix: brand.slice(0, dotIndex),
            suffix: brand.slice(dotIndex),
        };
    });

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
    class="bg-light-surface-container/80 hero-motif sticky top-0 z-30 backdrop-blur-sm"
>
    <div
        class="md:px-gutter-xl mx-auto flex h-16 max-w-300 items-center justify-between gap-3 px-5 sm:gap-6 md:grid md:h-18 md:grid-cols-[1fr_auto_1fr] lg:h-20"
    >
        <a
            href="/"
            class="group focus-visible:outline-light-primary inline-flex shrink-0 items-center gap-2.5 justify-self-start rounded-xs focus-visible:outline-2 focus-visible:outline-offset-2"
        >
            <span
                class="bg-light-primary border-light-on-surface/25 text-light-on-primary font-mono text-mono-sm ease-state-change inline-flex size-7 -rotate-6 items-center justify-center rounded-sm border font-semibold shadow-[2px_2px_0px_0px_rgba(115,92,0,0.22)] transition-transform duration-150 group-hover:rotate-0"
                aria-hidden="true"
            >
                &gt;_
            </span>
            <span
                class="font-headline text-title-lg text-light-on-surface tracking-tight"
            >
                {brandParts.prefix}{#if brandParts.suffix}<span
                        class="text-light-primary"
                    >
                        {brandParts.suffix}
                    </span>{/if}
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
                    aria-current={isCurrent ? "page" : undefined}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    class={cn(
                        "py-1 font-label text-label-lg whitespace-nowrap transition-all duration-150 ease-state-change",
                        isCurrent
                            ? "relative font-medium text-light-primary"
                            : "text-light-on-surface-variant hover:text-light-on-surface hover:-translate-y-0.5",
                    )}
                >
                    {#if link.tabletLabel}
                        <span class="lg:hidden">{link.tabletLabel}</span>
                        <span class="hidden lg:inline">{link.label}</span>
                    {:else}
                        {link.label}
                    {/if}
                    {#if isCurrent}
                        <NavUnderline
                            class="text-light-primary/75 absolute -bottom-0.5 left-0 h-1.5 w-full"
                        />
                    {/if}
                </a>
            {/each}
        </nav>

        <div
            class="flex shrink-0 items-center gap-2 justify-self-end sm:gap-3.5"
        >
            <div class="relative" data-theme-picker bind:this={pickerRef}>
                <Button
                    variant="outline"
                    size="icon"
                    onclick={toggleThemeMenu}
                    aria-haspopup="listbox"
                    aria-expanded={isThemeMenuOpen}
                    aria-label="Select theme"
                    class="border-light-outline-variant/80 -rotate-2 shadow-[2px_2px_0px_0px_rgba(115,92,0,0.12)] hover:-translate-y-0.5 hover:rotate-0 hover:bg-light-surface-container-lowest hover:text-light-primary"
                >
                    {#if selectedTheme === "dark"}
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
                        class="bg-light-surface-container-lowest border-light-on-surface/15 absolute top-full right-0 z-50 mt-2.5 flex w-52 flex-col gap-1.5 rounded-md border-2 p-2 pt-3 shadow-[5px_5px_0px_0px_rgba(115,92,0,0.16)]"
                    >
                        <span
                            class="bg-light-on-primary-container/50 border-light-on-surface/10 pointer-events-none absolute -top-2 left-1/2 h-3 w-10 -translate-x-1/2 -rotate-1 rounded-xs border"
                            aria-hidden="true"
                        ></span>
                        {#each THEME_OPTIONS as option (option.id)}
                            {@const isSelected = selectedTheme === option.id}
                            <button
                                type="button"
                                role="option"
                                aria-selected={isSelected}
                                onclick={() => selectTheme(option.id)}
                                class={cn(
                                    "w-full flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-sm border font-label text-label-sm transition-all duration-150 ease-state-change cursor-pointer",
                                    isSelected
                                        ? "bg-light-on-primary-container/30 border-light-on-surface/15 text-light-on-surface shadow-[2px_2px_0px_0px_rgba(115,92,0,0.12)] rotate-[-0.6deg]"
                                        : "border-transparent text-light-on-surface-variant hover:bg-light-surface-container/80 hover:text-light-on-surface",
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
                                <span class="text-mono-sm font-mono">
                                    {option.code}
                                </span>
                            </button>
                        {/each}
                    </div>
                {/if}
            </div>

            <Button
                href={contactHref}
                variant="soft"
                size="sm"
                class="border-light-primary/45 text-label-lg rotate-1 gap-1.5 shadow-[2px_3px_0px_0px_rgba(115,92,0,0.18)] hover:-translate-y-0.5 hover:rotate-0 active:translate-x-px active:translate-y-0.5 active:shadow-none sm:gap-2 sm:px-5 sm:py-2.5"
            >
                <HugeiconsIcon
                    icon={Mail01Icon}
                    size={16}
                    className="shrink-0 transition-transform duration-150 ease-state-change group-hover:-rotate-12"
                />
                <span>Get in touch</span>
            </Button>
        </div>
    </div>
</header>
