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
  <rect x="3" y="5" width="12" height="3" rx="1.5" fill="#574500"></rect>
  <rect x="9" y="16" width="12" height="3" rx="1.5" fill="#574500"></rect>
  <path
    d="M5 12h14"
    stroke="#6A5D39"
    stroke-width="2.2"
    stroke-linecap="round"
  ></path>
  <circle cx="19" cy="6.5" r="2" fill="#6A5D39"></circle>
</svg>
