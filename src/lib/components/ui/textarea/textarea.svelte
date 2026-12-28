<script lang="ts">
  import type { HTMLTextareaAttributes } from 'svelte/elements';

  import { cn, type WithElementRef, type WithoutChildren } from '#lib/utils';

  let {
    ref = $bindable(null),
    value = $bindable(),
    class: className,
    'data-slot': dataSlot = 'textarea',
    ...restProps
  }: WithoutChildren<WithElementRef<HTMLTextareaAttributes>> = $props();
</script>

<textarea
  bind:this={ref}
  data-slot={dataSlot}
  class={cn(
    'w-full px-3.5 py-2.5 rounded-sm bg-light-surface-container-lowest border border-light-outline-variant/50 text-light-on-surface font-body text-body-md placeholder:text-light-outline transition-colors duration-150 ease-state-change focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none disabled:cursor-not-allowed disabled:opacity-50',
    className,
  )}
  bind:value
  {...restProps}
></textarea>
