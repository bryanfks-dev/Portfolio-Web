<script lang="ts">
  import type { SVGAttributes } from 'svelte/elements';

  import { cn } from '#lib/utils';

  interface Props extends SVGAttributes<SVGSVGElement> {}

  let { class: className, ...rest }: Props = $props();
</script>

<svg
  viewBox="0 0 104 92"
  fill="none"
  aria-hidden="true"
  class={cn('pointer-events-none', className)}
  {...rest}
>
  <!-- Soft shadow -->
  <path
    d="M12 12H94V78L86 75L78 80L70 76L62 81L54 76L46 80L38 76L30 81L22 76L12 80V12Z"
    fill="rgba(var(--shadow-tint), 0.14)"
  />

  <!-- Torn graph-paper scrap -->
  <path
    d="M8 8H90V74L82 71L74 76L66 72L58 77L50 72L42 76L34 72L26 77L18 72L8 76V8Z"
    fill="var(--surface-container-low)"
    stroke="var(--outline-variant)"
    stroke-width="1.2"
    stroke-linejoin="round"
  />
  <!-- Subtle graph lines -->
  <path
    d="M8 24H90M8 40H90M8 56H90M28 8V72M49 8V72M70 8V72"
    stroke="var(--outline-variant)"
    stroke-opacity="0.45"
    stroke-width="0.7"
  />

  <!-- Event-driven / ER topology diagram -->
  <circle
    cx="28"
    cy="28"
    r="9"
    fill="var(--secondary-container)"
    stroke="var(--secondary)"
    stroke-width="1.4"
  />
  <circle
    cx="70"
    cy="28"
    r="9"
    fill="var(--on-primary-container)"
    fill-opacity="0.65"
    stroke="var(--primary)"
    stroke-width="1.4"
  />
  <rect
    x="37"
    y="49"
    width="24"
    height="14"
    rx="2"
    fill="var(--surface-container-highest)"
    stroke="var(--on-surface)"
    stroke-opacity="0.6"
    stroke-width="1.3"
  />

  <!-- Dashed event arrows -->
  <path
    d="M37 28H59M56 25L59 28L56 31"
    stroke="var(--primary)"
    stroke-width="1.4"
    stroke-linecap="round"
    stroke-linejoin="round"
  />
  <path
    d="M28 37V56H37"
    stroke="var(--on-surface)"
    stroke-opacity="0.55"
    stroke-width="1.2"
    stroke-dasharray="2.5 2"
    stroke-linecap="round"
    stroke-linejoin="round"
  />
  <path
    d="M70 37V56H61"
    stroke="var(--on-surface)"
    stroke-opacity="0.55"
    stroke-width="1.2"
    stroke-dasharray="2.5 2"
    stroke-linecap="round"
    stroke-linejoin="round"
  />
</svg>
