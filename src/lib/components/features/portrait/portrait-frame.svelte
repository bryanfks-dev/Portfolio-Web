<script lang="ts">
  import type { Picture } from 'vite-imagetools';

  import { TapeAccent } from '#lib/components/ui/tape-accent';
  import { cn } from '#lib/utils';

  interface Props {
    src: Picture;
    hoverSrcs?: readonly Picture[];
    alt: string;
    class?: string;
    backdropClass?: string;
    frameClass?: string;
    tapeClass?: string;
  }

  let {
    src,
    hoverSrcs = [],
    alt,
    class: className,
    backdropClass,
    frameClass,
    tapeClass,
  }: Props = $props();

  let isHovered = $state(false);
  let hoverIndex = $state(-1);

  const handleMouseEnter = () => {
    if (hoverSrcs.length === 0) {
      return;
    }

    isHovered = true;
    hoverIndex = (hoverIndex + 1) % hoverSrcs.length;
  };

  const handleMouseLeave = () => {
    isHovered = false;
  };
</script>

<div
  class={cn('group relative inline-block shrink-0', className)}
  onmouseenter={handleMouseEnter}
  onmouseleave={handleMouseLeave}
  role="presentation"
>
  <div
    class={cn(
      'bg-primary/20 border-primary/40 ease-surface-enter absolute inset-0 rotate-6 rounded-tl-3xl rounded-tr-lg rounded-br-3xl rounded-bl-lg border transition-transform duration-240 group-hover:rotate-12',
      backdropClass,
    )}
    aria-hidden="true"
  ></div>
  <div
    class={cn(
      'border-outline-variant/80 ease-surface-enter relative aspect-9/10 w-36 -rotate-3 overflow-hidden rounded-tl-3xl rounded-tr-lg rounded-br-3xl rounded-bl-lg border-2 shadow-[6px_6px_0px_0px_rgba(var(--shadow-tint),0.28)] transition-all duration-240 group-hover:scale-[1.03] group-hover:rotate-0 group-hover:shadow-[9px_9px_0px_0px_rgba(var(--shadow-tint),0.42)] sm:w-44 lg:w-60 dark:group-hover:shadow-[9px_9px_0px_0px_rgba(var(--shadow-tint),0.54)]',
      frameClass,
    )}
  >
    <enhanced:img
      {src}
      {alt}
      class="block h-full w-full object-cover object-top"
    />
    {#each hoverSrcs as hoverSrc, index (hoverSrc.img.src)}
      <enhanced:img
        src={hoverSrc}
        alt=""
        aria-hidden="true"
        class={cn(
          'ease-surface-enter pointer-events-none absolute inset-0 block h-full w-full object-cover object-top transition-opacity duration-240',
          isHovered && index === hoverIndex ? 'opacity-100' : 'opacity-0',
        )}
      />
    {/each}
  </div>
  <TapeAccent
    class={cn(
      'bg-on-primary-container/55 dark:bg-primary/30 ease-surface-enter -top-2.5 left-1/2 h-4 w-14 -translate-x-1/2 -rotate-3 backdrop-blur-[1px] transition-transform duration-240 group-hover:-translate-y-0.5 group-hover:rotate-0',
      tapeClass,
    )}
  />
</div>
