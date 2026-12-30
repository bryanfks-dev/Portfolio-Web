<script lang="ts">
  import type { Picture } from 'vite-imagetools';

  import { TapeAccent } from '#lib/components/ui/tape-accent';
  import { cn } from '#lib/utils';

  interface Props {
    lightSrc: Picture;
    darkSrc: Picture;
    alt: string;
    statusTag: string;
    variant?: 'primary' | 'error';
    class?: string;
  }

  let {
    lightSrc,
    darkSrc,
    alt,
    statusTag,
    variant = 'primary',
    class: className,
  }: Props = $props();

  const isError = $derived(variant === 'error');
  const imageClass = $derived(
    cn(
      'border-on-surface/15 ease-surface-enter relative aspect-square w-full rounded-lg border-2 object-cover shadow-[6px_6px_0px_0px_rgba(var(--shadow-tint),0.22)] transition-transform duration-240 group-hover:rotate-0',
      isError ? 'rotate-2' : '-rotate-2',
    ),
  );
</script>

<div class={cn('group relative mx-auto max-w-xs sm:max-w-sm', className)}>
  <div
    class={cn(
      'ease-surface-enter absolute inset-0 rounded-lg border transition-transform duration-240',
      isError
        ? 'bg-error/10 border-error/30 -rotate-3 group-hover:-rotate-6'
        : 'bg-primary/20 border-primary/40 rotate-3 group-hover:rotate-6',
    )}
    aria-hidden="true"
  ></div>
  <enhanced:img
    src={lightSrc}
    {alt}
    class={cn(imageClass, 'dark:hidden')}
  />
  <enhanced:img
    src={darkSrc}
    {alt}
    class={cn(imageClass, 'hidden dark:block')}
  />
  <TapeAccent
    class={cn(
      'bg-on-primary-container/55 dark:bg-primary/30 ease-surface-enter -top-2 left-1/2 h-4 w-16 -translate-x-1/2 backdrop-blur-[1px] transition-transform duration-240 group-hover:-translate-y-0.3 group-hover:rotate-0',
      isError ? 'rotate-2' : '-rotate-3',
    )}
  />
  <span
    class={cn(
      'bg-surface-container-lowest font-mono text-mono-sm pointer-events-none absolute -right-2 -bottom-3 rounded-xs border px-2.5 py-1 shadow-[2px_2px_0px_0px_rgba(var(--shadow-tint),0.16)]',
      isError
        ? 'border-error/35 text-error -rotate-2'
        : 'border-on-surface/20 text-primary rotate-2',
    )}
    aria-hidden="true"
  >
    {statusTag}
  </span>
</div>
