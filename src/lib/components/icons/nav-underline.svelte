<script lang="ts" module>
  export type UnderlineVariant = 'arc' | 'squiggle' | 'double' | 'marker';
</script>

<script lang="ts">
  import type { SVGAttributes } from 'svelte/elements';

  import { cn } from '#lib/utils';

  interface Props extends SVGAttributes<SVGSVGElement> {
    variant?: UnderlineVariant;
  }

  let { variant = 'arc', class: className, ...rest }: Props = $props();
</script>

<svg
  viewBox="0 0 220 12"
  fill="none"
  preserveAspectRatio="none"
  aria-hidden="true"
  class={cn('pointer-events-none', className)}
  {...rest}
>
  {#if variant === 'squiggle'}
    <path
      d="M2 7C16 2 30 11 45 6C60 1 74 11 89 6C104 1 118 11 133 6C148 1 162 11 177 6C192 1 206 10 218 5.5"
      stroke="currentColor"
      stroke-width="2.8"
      stroke-linecap="round"
    />
  {:else if variant === 'double'}
    <path
      d="M2 5.5C60 2 150 2 218 5"
      stroke="currentColor"
      stroke-width="2.4"
      stroke-linecap="round"
    />
    <path
      d="M6 10C68 7 155 7.5 214 9.5"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
    />
  {:else if variant === 'marker'}
    <path
      d="M3 7.5C65 4.5 155 4.5 217 7"
      stroke="currentColor"
      stroke-width="7"
      stroke-opacity="0.38"
      stroke-linecap="round"
    />
  {:else}
    <path
      d="M2 8.5C55 2.5 145 2 218 7.5"
      stroke="currentColor"
      stroke-width="3.2"
      stroke-linecap="round"
    />
  {/if}
</svg>
