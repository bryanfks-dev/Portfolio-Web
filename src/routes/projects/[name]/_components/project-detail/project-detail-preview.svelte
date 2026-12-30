<script lang="ts">
  import { ArrowExpand01Icon, ArrowShrink01Icon } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';
  import type { Picture } from 'vite-imagetools';

  import { Button } from '#lib/components/ui/button';
  import { TapeAccent } from '#lib/components/ui/tape-accent';
  import { cn } from '#lib/utils';

  interface Props {
    image: Picture;
    imageAlt: string;
  }

  let { image, imageAlt }: Props = $props();

  let isExpanded = $state(false);
</script>

<section
  class="px-gutter-lg lg:px-page-margin max-w-page mx-auto w-full pt-8 pb-6 md:pt-12 md:pb-10"
>
  <div
    class={cn(
      'group ease-surface-enter relative transition-transform duration-240',
      isExpanded ? 'rotate-0' : 'hover:rotate-0 md:rotate-[-0.4deg]',
    )}
  >
    <TapeAccent
      class="-top-2.5 left-10 z-10 h-5 w-20 -rotate-6 backdrop-blur-[1px]"
    />
    <TapeAccent
      class="-top-2.5 right-10 z-10 h-5 w-20 rotate-6 backdrop-blur-[1px]"
    />
    <enhanced:img
      src={image}
      alt={imageAlt}
      class={cn(
        'border-on-surface/15 w-full rounded-md border-2 shadow-[6px_6px_0px_0px_rgba(var(--shadow-tint),0.16)]',
        isExpanded
          ? 'h-auto object-contain'
          : 'h-60 object-cover md:h-80 lg:h-96',
      )}
    />
    <Button
      variant="secondary"
      size="sm"
      aria-expanded={isExpanded}
      aria-label={isExpanded
        ? 'Collapse project preview image'
        : 'Expand project preview image'}
      onclick={() => {
        isExpanded = !isExpanded;
      }}
      class="bg-surface-container-lowest/90 dark:bg-surface-container-low/90 absolute right-3 bottom-3 z-10 h-8 gap-1.5 px-2.5 text-xs backdrop-blur-xs transition-all duration-200 md:opacity-85 md:group-hover:opacity-100"
    >
      <HugeiconsIcon
        icon={isExpanded ? ArrowShrink01Icon : ArrowExpand01Icon}
        class="size-3.5"
        strokeWidth={2}
      />
      <span class="hidden sm:inline">
        {isExpanded ? 'Collapse' : 'Expand'}
      </span>
    </Button>
  </div>
</section>
