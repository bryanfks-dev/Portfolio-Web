<script lang="ts">
  import type { SVGAttributes } from 'svelte/elements';

  interface Props extends SVGAttributes<SVGSVGElement> {}

  let { class: className, ...rest }: Props = $props();
</script>

<svg
  width="24"
  height="40"
  viewBox="0 0 24 40"
  fill="none"
  aria-hidden="true"
  class={className}
  {...rest}
>
  <path
    d="M8 13V7.5C8 4.46 10.46 2 13.5 2C16.54 2 19 4.46 19 7.5V30.5C19 34.64 15.64 38 11.5 38C7.36 38 4 34.64 4 30.5V9.5C4 6.74 6.24 4.5 9 4.5C11.76 4.5 14 6.74 14 9.5V29.5C14 30.88 12.88 32 11.5 32C10.12 32 9 30.88 9 29.5V15"
    class="stroke-on-surface dark:stroke-on-primary"
    stroke-width="3.6"
    stroke-linecap="round"
    stroke-linejoin="round"
  />
  <path
    d="M8 13V7.5C8 4.46 10.46 2 13.5 2C16.54 2 19 4.46 19 7.5V30.5C19 34.64 15.64 38 11.5 38C7.36 38 4 34.64 4 30.5V9.5C4 6.74 6.24 4.5 9 4.5C11.76 4.5 14 6.74 14 9.5V29.5C14 30.88 12.88 32 11.5 32C10.12 32 9 30.88 9 29.5V15"
    class="stroke-on-primary-container dark:stroke-primary"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
  />
</svg>
