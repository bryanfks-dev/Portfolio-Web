<script lang="ts">
  import { Popover as PopoverPrimitive } from 'bits-ui';
  import type { ComponentProps } from 'svelte';

  import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';

  import PopoverPortal from './popover-portal.svelte';

  let {
    ref = $bindable(null),
    class: className,
    sideOffset = 4,
    align = 'center',
    portalProps,
    ...restProps
  }: PopoverPrimitive.ContentProps & {
    portalProps?: WithoutChildrenOrChild<ComponentProps<typeof PopoverPortal>>;
  } = $props();
</script>

<PopoverPortal {...portalProps}>
  <PopoverPrimitive.Content
    bind:ref
    data-slot="popover-content"
    {sideOffset}
    {align}
    class={cn(
      'bg-surface-container-lowest dark:bg-surface-container-low text-on-surface border-on-surface/15 relative z-50 flex w-72 origin-(--bits-popover-content-transform-origin) flex-col gap-1.5 rounded-xs border-2 p-2 text-sm shadow-[4px_4px_0px_0px_rgba(var(--shadow-tint),0.14)] outline-hidden hover:shadow-[7px_7px_0px_0px_rgba(var(--shadow-tint),0.30)] dark:shadow-[4px_4px_0px_0px_rgba(var(--shadow-tint),0.22)] dark:hover:shadow-[7px_7px_0px_0px_rgba(var(--shadow-tint),0.42)]',
      className,
    )}
    {...restProps}
  />
</PopoverPortal>
