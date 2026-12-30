<script lang="ts">
  import type { Picture } from 'vite-imagetools';

  import { TapeAccent } from '#lib/components/ui/tape-accent';
  import { cn } from '#lib/utils';

  interface Props {
    src: Picture;
    alt: string;
    class?: string;
  }

  let { src, alt, class: className }: Props = $props();
</script>

<div class={cn('group relative inline-block shrink-0', className)}>
  <div
    class="bg-primary/20 border-primary/40 ease-surface-enter absolute inset-0 rotate-6 rounded-tl-3xl rounded-tr-lg rounded-br-3xl rounded-bl-lg border transition-transform duration-240 group-hover:rotate-12"
    aria-hidden="true"
  ></div>
  <enhanced:img
    {src}
    {alt}
    class="border-outline-variant/80 ease-surface-enter relative aspect-9/10 w-36 -rotate-3 rounded-tl-3xl rounded-tr-lg rounded-br-3xl rounded-bl-lg border-2 object-cover object-top shadow-[6px_6px_0px_0px_rgba(var(--shadow-tint),0.28)] transition-all duration-240 group-hover:scale-[1.03] group-hover:rotate-0 group-hover:shadow-[9px_9px_0px_0px_rgba(var(--shadow-tint),0.42)] sm:w-44 lg:w-60 dark:group-hover:shadow-[9px_9px_0px_0px_rgba(var(--shadow-tint),0.54)]"
  />
  <TapeAccent
    class="bg-on-primary-container/55 dark:bg-primary/30 ease-surface-enter -top-2.5 left-1/2 h-4 w-14 -translate-x-1/2 -rotate-3 backdrop-blur-[1px] transition-transform duration-240 group-hover:-translate-y-0.5 group-hover:rotate-0"
  />
</div>
