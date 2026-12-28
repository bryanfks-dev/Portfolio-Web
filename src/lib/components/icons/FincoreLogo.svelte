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
  <polygon
    points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5"
    stroke="#6A5D39"
    stroke-width="1.8"
    stroke-linejoin="round"
  ></polygon>
  <rect x="9" y="9" width="6" height="6" rx="1" fill="#6A5D39"></rect>
</svg>
