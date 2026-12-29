<script lang="ts">
  import type { SVGAttributes } from 'svelte/elements';

  import { cn } from '#lib/utils';

  interface Props extends SVGAttributes<SVGSVGElement> {}

  let { class: className, ...rest }: Props = $props();
</script>

<svg
  viewBox="0 0 24 24"
  class={cn('size-5', className)}
  fill="none"
  aria-hidden="true"
  {...rest}
>
  <path
    d="M4 15.5c0-2.2 1.8-4 4-4 .4 0 .8.06 1.18.17A5.5 5.5 0 0 1 19.5 13c0 .18-.01.36-.03.53A3.25 3.25 0 0 1 17.75 19.5H8a4 4 0 0 1-4-4Z"
    fill="#574500"
    fill-opacity="0.18"
    stroke="#574500"
    stroke-width="1.8"
    stroke-linejoin="round"
  ></path>
  <path
    d="M8.5 15l2-2.5 2 2 3-3.5"
    stroke="#574500"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
  ></path>
</svg>
