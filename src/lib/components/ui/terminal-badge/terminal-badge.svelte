<script lang="ts">
  import { cn } from '#lib/utils';

  export interface TerminalBadgeProps {
    size?: 'sm' | 'md';
    class?: string;
  }

  let { size = 'sm', class: className }: TerminalBadgeProps = $props();
</script>

<span
  class={cn(
    'bg-light-primary border-light-on-surface/25 text-light-on-primary font-mono text-mono-sm inline-flex shrink-0 items-center justify-center rounded-sm border font-semibold shadow-[2px_2px_0px_0px_rgba(115,92,0,0.22)]',
    size === 'sm'
      ? 'size-7 -rotate-6 transition-transform duration-150 ease-state-change group-hover:rotate-0'
      : 'size-9 -rotate-3',
    className,
  )}
  aria-hidden="true"
>
  &gt;_
</span>
