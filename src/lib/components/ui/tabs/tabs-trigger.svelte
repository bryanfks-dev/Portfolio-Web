<script lang="ts">
  import { Tabs as TabsPrimitive } from 'bits-ui';

  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: TabsPrimitive.TriggerProps = $props();
</script>

<TabsPrimitive.Trigger
  bind:ref
  data-slot="tabs-trigger"
  class={cn(
    "font-label text-label-lg text-on-surface-variant hover:bg-surface-container/60 hover:text-on-surface focus-visible:outline-primary relative inline-flex cursor-pointer items-center justify-center gap-2 rounded-[2px] border border-transparent px-3.5 py-2 whitespace-nowrap select-none focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    'data-active:bg-on-primary-container/30 data-active:border-on-surface/20 data-active:text-on-surface data-active:hover:bg-on-primary-container/30 dark:data-active:bg-primary/15 dark:data-active:border-primary/40 dark:data-active:hover:bg-primary/15 data-active:-rotate-1 data-active:shadow-[2px_2px_0px_0px_rgba(var(--shadow-tint),0.16)]',
    className,
  )}
  {...restProps}
/>
