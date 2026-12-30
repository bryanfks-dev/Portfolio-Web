<script lang="ts">
  import { Button } from '#lib/components/ui/button';
  import { cn } from '#lib/utils';

  interface Props {
    label: string;
    count: number;
    active: boolean;
    onclick: () => void;
    class?: string;
  }

  let { label, count, active, onclick, class: className }: Props = $props();
</script>

<Button
  variant="ghost"
  role="tab"
  aria-selected={active}
  {onclick}
  class={cn(
    'ease-state-change rounded-[2px] px-3.5 py-2 whitespace-nowrap transition-all duration-150',
    active
      ? 'bg-on-primary-container/30 border-on-surface/20 text-on-surface hover:bg-on-primary-container/30 dark:bg-primary/15 dark:border-primary/40 dark:hover:bg-primary/15 hover:text-on-surface -rotate-1 shadow-[2px_2px_0px_0px_rgba(var(--shadow-tint),0.16)]'
      : 'text-on-surface-variant hover:bg-surface-container/60 hover:text-on-surface border-transparent bg-transparent',
    className,
  )}
>
  <span>{label}</span>
  <span
    class={cn(
      'text-mono-sm rounded-[2px] px-1.5 py-0.5 font-mono tabular-nums',
      active
        ? 'bg-secondary-container text-on-secondary-container'
        : 'bg-surface-container text-outline',
    )}
  >
    {count}
  </span>
</Button>
