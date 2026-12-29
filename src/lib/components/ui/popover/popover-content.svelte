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
      'bg-surface-container-lowest text-on-surface border-on-surface/15 relative z-50 flex w-72 origin-(--bits-popover-content-transform-origin) flex-col gap-1.5 rounded-xs border-2 p-2 text-sm shadow-[3px_3px_0px_0px_rgba(var(--shadow-tint),0.16)] outline-hidden',
      className,
    )}
    {...restProps}
  />
</PopoverPortal>
