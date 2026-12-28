<script lang="ts">
  import { cn } from '#lib/utils';

  export interface TapeAccentProps {
    class?: string;
  }

  let { class: className }: TapeAccentProps = $props();
</script>

<span
  class={cn(
    'bg-light-on-primary-container/50 border-light-on-surface/10 pointer-events-none absolute rounded-xs border',
    className,
  )}
  aria-hidden="true"
></span>
