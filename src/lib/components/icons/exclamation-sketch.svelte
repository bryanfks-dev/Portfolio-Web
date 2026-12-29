<script lang="ts">
  import type { SVGAttributes } from 'svelte/elements';

  import { cn } from '#lib/utils';

  interface Props extends SVGAttributes<SVGSVGElement> {}

  let { class: className, ...rest }: Props = $props();
</script>

<svg
  viewBox="0 0 28 34"
  fill="none"
  aria-hidden="true"
  class={cn('pointer-events-none', className)}
  {...rest}
>
  <path
    d="M8.5 5.5C8.2 3.6 9.8 2.2 12 2.2C14.3 2.2 15.8 3.7 15.4 5.8L13.4 19.2C13.2 20.6 12.1 21.4 10.9 21.4C9.7 21.4 8.8 20.5 8.7 19.1L8.5 5.5Z"
    fill="currentColor"
    stroke="currentColor"
    stroke-width="1.5"
    stroke-linejoin="round"
  />
  <circle cx="11.2" cy="27.8" r="2.9" fill="currentColor" />
  <path
    d="M20.5 4.5L23.5 2.5M21.5 9.5L25.2 8.8"
    stroke="currentColor"
    stroke-width="2.2"
    stroke-linecap="round"
  />
</svg>
