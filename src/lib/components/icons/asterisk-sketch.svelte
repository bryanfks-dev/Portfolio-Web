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
    d="M14 5.5C13.8 12.2 13.9 19.2 14.2 26.2"
    stroke="currentColor"
    stroke-width="3.2"
    stroke-linecap="round"
  />
  <path
    d="M5.2 10.8C11.2 14.1 17 17.6 22.8 21.2"
    stroke="currentColor"
    stroke-width="3.2"
    stroke-linecap="round"
  />
  <path
    d="M22.8 10.8C16.8 14.2 11 17.6 5.2 21.2"
    stroke="currentColor"
    stroke-width="3.2"
    stroke-linecap="round"
  />
</svg>
