<script lang="ts">
  import { Moon02Icon, Sun01Icon, Tick02Icon } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';

  import NavUnderline from '#lib/components/icons/nav-underline.svelte';
  import { Button } from '#lib/components/ui/button';
  import * as Popover from '#lib/components/ui/popover';
  import { TapeAccent } from '#lib/components/ui/tape-accent';
  import type { ThemeMode, ThemeOption } from '#lib/types/theme';
  import { cn } from '#lib/utils';

  interface Props {
    options: readonly ThemeOption[];
    selectedTheme: ThemeMode;
    onSelect: (mode: ThemeMode) => void;
  }

  let { options, selectedTheme, onSelect }: Props = $props();

  let open = $state(false);

  const handleSelect = (mode: ThemeMode): void => {
    onSelect(mode);
    open = false;
  };
</script>

<Popover.Root bind:open>
  <Popover.Trigger>
    {#snippet child({ props })}
      <Button
        {...props}
        variant="outline"
        size="icon"
        aria-label="Select theme"
        class="border-outline-variant/80 hover:bg-surface-container-lowest hover:text-primary ease-state-change -rotate-2 shadow-[2px_2px_0px_0px_rgba(var(--shadow-tint),0.12)] transition-all duration-150 hover:-translate-y-0.5 hover:rotate-0"
      >
        {#if selectedTheme === 'dark'}
          <HugeiconsIcon
            icon={Moon02Icon}
            size={20}
            class="text-primary shrink-0"
          />
        {:else}
          <HugeiconsIcon
            icon={Sun01Icon}
            size={20}
            class="text-primary shrink-0"
          />
        {/if}
      </Button>
    {/snippet}
  </Popover.Trigger>

  <Popover.Content
    role="listbox"
    aria-label="Select theme"
    side="bottom"
    align="center"
    sideOffset={16}
    class="data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-95 data-open:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 w-48 pt-3 duration-150"
  >
    <TapeAccent
      class="bg-primary/25 border-primary/20 -top-2 left-1/2 h-3.5 w-11 -translate-x-1/2 -rotate-2 rounded-[1px]"
    />

    <div
      class="border-outline-variant/65 flex items-center gap-2 border-b border-dashed px-1.5 pt-0.5 pb-2"
    >
      <span
        class="font-headline text-on-surface relative inline-block text-sm font-semibold"
      >
        <span>Theme</span>
        <NavUnderline
          class="text-primary absolute -bottom-0.5 left-0 h-1.5 w-full"
        />
      </span>
    </div>

    {#each options as option (option.id)}
      {@const isSelected = selectedTheme === option.id}
      <Button
        variant="ghost"
        size="sm"
        role="option"
        aria-selected={isSelected}
        onclick={() => handleSelect(option.id)}
        class={cn(
          'ease-state-change w-full justify-between gap-2.5 rounded-[2px] px-2.5 py-1.5 transition-all duration-150',
          isSelected
            ? 'bg-on-primary-container/25 border-on-surface/15 text-on-surface hover:bg-on-primary-container/25 dark:bg-primary/15 dark:border-primary/35 dark:hover:bg-primary/15 hover:text-on-surface -rotate-1 shadow-[2px_2px_0px_0px_rgba(var(--shadow-tint),0.12)]'
            : 'text-on-surface-variant hover:bg-surface-container/70 hover:text-on-surface border-transparent hover:translate-x-0.5',
        )}
      >
        <span class="flex items-center gap-2">
          {#if option.id === 'dark'}
            <HugeiconsIcon
              icon={Moon02Icon}
              size={16}
              class="text-on-surface-variant ease-state-change shrink-0 transition-transform duration-150 group-hover:-rotate-12"
            />
          {:else}
            <HugeiconsIcon
              icon={Sun01Icon}
              size={16}
              class="text-primary ease-state-change shrink-0 transition-transform duration-150 group-hover:rotate-12"
            />
          {/if}
          <span class="font-label text-label-lg">{option.label}</span>
        </span>
        {#if isSelected}
          <HugeiconsIcon
            icon={Tick02Icon}
            size={16}
            class="text-primary shrink-0"
          />
        {/if}
      </Button>
    {/each}
  </Popover.Content>
</Popover.Root>
