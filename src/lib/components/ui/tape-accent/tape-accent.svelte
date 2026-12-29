<script lang="ts">
  import { cn } from '#lib/utils';

  export interface TapeAccentProps {
    class?: string;
  }

  let { class: className }: TapeAccentProps = $props();
</script>

<span
  class={cn(
    'bg-on-primary-container/50 border-on-surface/10 dark:bg-primary/30 dark:border-primary/30 pointer-events-none absolute z-10 rounded-xs border',
    className,
  )}
  aria-hidden="true"
></span>
