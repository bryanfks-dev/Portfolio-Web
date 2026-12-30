<script lang="ts">
  import {
    ArrowDown01Icon,
    ArrowUpRight01Icon,
    SourceCodeIcon,
  } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';

  import { Button } from '#lib/components/ui/button';
  import { HighlightedText } from '#lib/components/ui/highlighted-text';
  import * as Popover from '#lib/components/ui/popover';
  import { TapeAccent } from '#lib/components/ui/tape-accent';
  import type { ProjectRepoItem } from '#lib/types/projects';
  import { cn } from '#lib/utils';

  interface Props {
    label: string;
    repos: readonly ProjectRepoItem[];
  }

  let { label, repos }: Props = $props();

  let open = $state(false);
</script>

<Popover.Root bind:open>
  <Popover.Trigger>
    {#snippet child({ props })}
      <Button
        {...props}
        class="ease-state-change -rotate-1 transition-all duration-150 hover:rotate-0"
      >
        <HugeiconsIcon icon={SourceCodeIcon} size={16} class="shrink-0" />
        <span>{label}</span>
        <span
          aria-hidden="true"
          class="bg-on-primary/30 mx-0.5 h-4 w-px shrink-0"
        ></span>
        <HugeiconsIcon
          icon={ArrowDown01Icon}
          size={16}
          class={cn(
            'ease-state-change shrink-0 transition-transform duration-150',
            open && 'rotate-180',
          )}
        />
      </Button>
    {/snippet}
  </Popover.Trigger>

  <Popover.Content
    side="bottom"
    align="start"
    sideOffset={12}
    class="data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-95 data-open:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 ease-state-change w-52 pt-3 transition-all duration-150"
  >
    <TapeAccent
      class="bg-primary/25 border-primary/20 -top-2 left-1/2 h-3.5 w-11 -translate-x-1/2 -rotate-2 rounded-[1px]"
    />

    <div
      class="border-outline-variant/65 dark:border-outline/25 flex items-center gap-2 border-b border-dashed px-1.5 pt-0.5 pb-2"
    >
      <HighlightedText
        color="solid"
        class="font-label text-label-sm tracking-wider uppercase"
      >
        Repositories
      </HighlightedText>
    </div>

    <div class="mt-2 flex flex-col gap-1">
      {#each repos as repo (repo.label)}
        <a
          href={repo.url}
          target="_blank"
          rel="noopener noreferrer"
          onclick={() => {
            open = false;
          }}
          class="group font-label text-label-md text-on-surface hover:bg-surface-container hover:text-primary ease-state-change flex cursor-pointer items-center justify-between rounded-xs px-2 py-1.5 transition-colors duration-150"
        >
          <span>{repo.label}</span>
          <HugeiconsIcon
            icon={ArrowUpRight01Icon}
            size={14}
            class="text-outline group-hover:text-primary ease-state-change shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
      {/each}
    </div>
  </Popover.Content>
</Popover.Root>
