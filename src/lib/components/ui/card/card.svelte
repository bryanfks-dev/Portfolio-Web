<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  import PeelCorner from '#lib/components/icons/peel-corner.svelte';
  import { cn, type WithElementRef } from '#lib/utils';

  interface Props extends WithElementRef<HTMLAttributes<HTMLElement>> {
    as?: 'div' | 'article' | 'aside';
    interactive?: boolean;
    peel?: 'sm' | 'md' | 'none';
    surfaceClass?: string;
    accent?: Snippet;
  }

  let {
    ref = $bindable(null),
    as = 'div',
    interactive = false,
    peel = 'md',
    surfaceClass,
    accent,
    class: className,
    children,
    ...restProps
  }: Props = $props();

  const baseShadowClasses =
    'filter-[drop-shadow(4px_4px_0px_rgba(var(--shadow-tint),0.14))] dark:filter-[drop-shadow(4px_4px_0px_rgba(var(--shadow-tint),0.22))] hover:filter-[drop-shadow(7px_7px_0px_rgba(var(--shadow-tint),0.30))] dark:hover:filter-[drop-shadow(7px_7px_0px_rgba(var(--shadow-tint),0.42))]';

  const clipPath = $derived(
    peel === 'sm'
      ? 'polygon(0 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%)'
      : 'polygon(0 0, 100% 0, 100% calc(100% - 24px), calc(100% - 24px) 100%, 0 100%)',
  );
</script>

{#if peel === 'none'}
  <svelte:element
    this={as}
    bind:this={ref}
    data-slot="card"
    class={cn(
      'rounded-card bg-surface-container-lowest dark:bg-surface-container-low text-on-surface flex flex-col',
      baseShadowClasses,
      interactive && 'cursor-pointer',
      className,
    )}
    {...restProps}
  >
    {@render accent?.()}
    {@render children?.()}
  </svelte:element>
{:else}
  <svelte:element
    this={as}
    bind:this={ref}
    data-slot="card"
    class={cn(
      'relative flex flex-col',
      baseShadowClasses,
      interactive && 'cursor-pointer',
      className,
    )}
    {...restProps}
  >
    {@render accent?.()}
    <div
      data-slot="card-surface"
      class={cn(
        'bg-surface-container-lowest dark:bg-surface-container-low text-on-surface border-on-surface/15 relative flex h-full flex-col rounded-tl-xs rounded-tr-xs rounded-bl-xs border-2',
        peel === 'sm' ? 'pb-6' : 'pb-7',
        surfaceClass,
      )}
      style:clip-path={clipPath}
    >
      {@render children?.()}
    </div>
    <PeelCorner size={peel} />
  </svelte:element>
{/if}
