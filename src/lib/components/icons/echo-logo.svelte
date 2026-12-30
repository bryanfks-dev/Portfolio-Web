<script lang="ts">
  import type { SVGAttributes } from 'svelte/elements';

  interface Props extends SVGAttributes<SVGSVGElement> {}

  let { class: className, ...rest }: Props = $props();
</script>

<svg
  viewBox="12 12 38 44"
  fill="none"
  aria-hidden="true"
  class={className}
  {...rest}
>
  <polygon points="16,16 30,24 30,40 16,32" fill="currentColor" />
  <polygon
    points="32,24 46,32 46,48 32,40"
    fill="currentColor"
    opacity="0.78"
  />
  <polygon
    points="18,34 32,42 32,52 18,44"
    fill="currentColor"
    opacity="0.45"
  />
</svg>
