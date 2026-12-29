<script lang="ts">
  import type { SVGAttributes } from 'svelte/elements';

  interface Props extends SVGAttributes<SVGSVGElement> {}

  let { class: className, ...rest }: Props = $props();
</script>

<svg
  viewBox="0 0 24 32"
  fill="none"
  aria-hidden="true"
  class={className}
  {...rest}
>
  <path
    d="M7.5 10.5C7.5 6.8 10.3 4.5 13.5 4.5C16.8 4.5 19 6.6 19 9.5C19 12.8 14.5 14.2 13.2 17.2C12.7 18.3 12.6 19.4 12.6 20.5"
    stroke="currentColor"
    stroke-width="3.2"
    stroke-linecap="round"
  />
  <circle cx="12.6" cy="26" r="2.1" fill="currentColor" />
</svg>
