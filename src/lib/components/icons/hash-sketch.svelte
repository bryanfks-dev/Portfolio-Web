<script lang="ts">
  import type { SVGAttributes } from 'svelte/elements';

  import { cn } from '#lib/utils';

  interface Props extends SVGAttributes<SVGSVGElement> {}

  let { class: className, ...rest }: Props = $props();
</script>

<svg
  viewBox="0 0 28 32"
  fill="none"
  aria-hidden="true"
  class={cn('pointer-events-none', className)}
  {...rest}
>
  <path
    d="M10.5 4.5C9.5 12 8.2 20 7.2 27.5"
    stroke="currentColor"
    stroke-width="3.2"
    stroke-linecap="round"
  />
  <path
    d="M20.5 4.5C19.5 12 18.2 20 17.2 27.5"
    stroke="currentColor"
    stroke-width="3.2"
    stroke-linecap="round"
  />
  <path
    d="M3.5 11.8C10.5 11 18 10.6 25 11.2"
    stroke="currentColor"
    stroke-width="3.2"
    stroke-linecap="round"
  />
  <path
    d="M2.5 21.2C9.5 20.4 17 20 24 20.6"
    stroke="currentColor"
    stroke-width="3.2"
    stroke-linecap="round"
  />
</svg>
