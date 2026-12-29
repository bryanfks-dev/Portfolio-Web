<script lang="ts">
  import { Moon02Icon, Sun01Icon, Tick02Icon } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';

  import NavUnderline from '#lib/components/icons/nav-underline.svelte';
  import { Button } from '#lib/components/ui/button';
  import * as Popover from '#lib/components/ui/popover';
  import { TapeAccent } from '#lib/components/ui/tape-accent';
  import { TerminalBadge } from '#lib/components/ui/terminal-badge';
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
        class="border-light-outline-variant/80 hover:bg-light-surface-container-lowest hover:text-light-primary -rotate-2 shadow-[2px_2px_0px_0px_rgba(115,92,0,0.12)] hover:-translate-y-0.5 hover:rotate-0"
      >
        {#if selectedTheme === 'dark'}
          <HugeiconsIcon
            icon={Moon02Icon}
            size={20}
            class="text-light-primary shrink-0"
          />
        {:else}
          <HugeiconsIcon
            icon={Sun01Icon}
            size={20}
            class="text-light-primary shrink-0"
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
    class="w-48 pt-3"
  >
    <TapeAccent
      class="bg-light-primary/25 border-light-primary/20 -top-2 left-1/2 h-3.5 w-11 -translate-x-1/2 -rotate-2 rounded-[1px]"
    />

    <div
      class="border-light-outline-variant/65 flex items-center gap-2 border-b border-dashed px-1.5 pt-0.5 pb-2"
    >
      <TerminalBadge
        size="sm"
        class="size-5 rounded-xs border-0 text-[10px] font-bold shadow-[1.5px_1.5px_0px_0px_rgba(115,92,0,0.22)]"
      />
      <span
        class="font-headline text-light-on-surface relative inline-block text-sm font-semibold"
      >
        <span>Theme</span>
        <NavUnderline class="text-light-primary -mt-0.5 block h-1.5 w-full" />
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
          'w-full justify-between gap-2.5 px-2.5 py-1.5',
          isSelected
            ? 'bg-light-on-primary-container/25 border-light-on-surface/15 text-light-on-surface hover:bg-light-on-primary-container/25 hover:text-light-on-surface -rotate-1 shadow-[2px_2px_0px_0px_rgba(115,92,0,0.12)]'
            : 'text-light-on-surface-variant hover:bg-light-surface-container/70 hover:text-light-on-surface border-transparent hover:translate-x-0.5',
        )}
      >
        <span class="flex items-center gap-2">
          {#if option.id === 'dark'}
            <HugeiconsIcon
              icon={Moon02Icon}
              size={16}
              class="text-light-on-surface-variant ease-state-change shrink-0 transition-transform duration-150 group-hover:-rotate-12"
            />
          {:else}
            <HugeiconsIcon
              icon={Sun01Icon}
              size={16}
              class="text-light-primary ease-state-change shrink-0 transition-transform duration-150 group-hover:rotate-12"
            />
          {/if}
          <span class="font-label text-label-lg">{option.label}</span>
        </span>
        {#if isSelected}
          <HugeiconsIcon
            icon={Tick02Icon}
            size={16}
            class="text-light-primary shrink-0"
          />
        {/if}
      </Button>
    {/each}
  </Popover.Content>
</Popover.Root>
