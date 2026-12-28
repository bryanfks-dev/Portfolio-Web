<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';

  import { cn, type WithElementRef } from '#lib/utils';

  interface Props extends WithElementRef<HTMLAttributes<HTMLElement>> {
    as?: 'div' | 'article' | 'aside';
    interactive?: boolean;
  }

  let {
    ref = $bindable(null),
    as = 'div',
    interactive = false,
    class: className,
    children,
    ...restProps
  }: Props = $props();
</script>

<svelte:element
  this={as}
  bind:this={ref}
  data-slot="card"
  class={cn(
    'rounded-card bg-light-surface-container-lowest text-light-on-surface flex flex-col',
    interactive && 'cursor-pointer',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</svelte:element>
