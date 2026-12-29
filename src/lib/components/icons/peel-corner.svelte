<script lang="ts">
  import type { SVGAttributes } from 'svelte/elements';

  import { cn } from '#lib/utils';

  interface Props extends SVGAttributes<SVGSVGElement> {
    size?: 'sm' | 'md' | 'lg';
  }

  let { size = 'md', class: className, ...restProps }: Props = $props();

  const isLarge = $derived(size === 'lg');
  const sizeClass = $derived(
    size === 'sm' ? 'size-5' : size === 'lg' ? 'size-10' : 'size-6',
  );
</script>

<svg
  viewBox={isLarge ? '0 0 40 40' : '0 0 24 24'}
  fill="none"
  aria-hidden="true"
  class={cn(
    'pointer-events-none absolute right-0 bottom-0 z-10',
    sizeClass,
    className,
  )}
  {...restProps}
>
  {#if isLarge}
    <path
      d="M0 40 L40 0 L8 0 C3.582 0 0 3.582 0 8 Z"
      class="fill-surface-container-high"
    />
    <path
      d="M0 40 L40 0 M0 40 L0 8 C0 3.582 3.582 0 8 0 L40 0"
      class="stroke-on-surface/20 dark:stroke-on-surface/25"
      stroke-width="1.5"
      stroke-linejoin="round"
    />
  {:else}
    <path
      d="M0 24 L24 0 L6 0 C2.686 0 0 2.686 0 6 Z"
      class="fill-surface-container-high"
    />
    <path
      d="M0 24 L24 0 M0 24 L0 6 C0 2.686 2.686 0 6 0 L24 0"
      class="stroke-on-surface/20 dark:stroke-on-surface/25"
      stroke-width="1.5"
      stroke-linejoin="round"
    />
  {/if}
</svg>
