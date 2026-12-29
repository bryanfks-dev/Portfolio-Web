<script lang="ts">
  import type { SVGAttributes } from 'svelte/elements';

  import { cn } from '#lib/utils';

  interface Props extends SVGAttributes<SVGSVGElement> {}

  let { class: className, ...rest }: Props = $props();
</script>

<svg
  viewBox="0 0 116 64"
  fill="none"
  aria-hidden="true"
  class={cn('pointer-events-none', className)}
  {...rest}
>
  <!-- Soft shadow -->
  <ellipse
    cx="58"
    cy="57"
    rx="44"
    ry="3.5"
    fill="rgba(var(--shadow-tint), 0.16)"
  />

  <!-- Lower steel blade -->
  <path
    d="M48 28L108 45.5C102 49.5 84 44 52 34.5L48 28Z"
    fill="var(--outline-variant)"
    stroke="var(--outline)"
    stroke-width="1.1"
    stroke-linejoin="round"
  />

  <!-- Upper steel blade -->
  <path
    d="M48 34.5L108 17C102 13 84 18.5 52 28L48 34.5Z"
    fill="var(--surface-container-highest)"
    stroke="var(--outline)"
    stroke-width="1.1"
    stroke-linejoin="round"
  />
  <path
    d="M56 27.5L101 17.5"
    stroke="var(--surface-container-lowest)"
    stroke-width="1.1"
    stroke-opacity="0.7"
    stroke-linecap="round"
  />

  <!-- Themed ergonomic handle shanks & rings -->
  <path
    d="M52 29L33 21.5C27 10 10 7 6 17C3 24.5 13 30 25 27.5L47 32.5Z"
    fill="var(--primary)"
    stroke="var(--on-surface)"
    stroke-opacity="0.45"
    stroke-width="1.2"
    stroke-linejoin="round"
  />
  <ellipse
    cx="18"
    cy="18.5"
    rx="8.5"
    ry="5.5"
    transform="rotate(-10 18 18.5)"
    fill="var(--surface-container)"
    stroke="var(--on-surface)"
    stroke-opacity="0.45"
    stroke-width="1.1"
  />

  <path
    d="M52 33.5L33 41C27 52.5 10 55.5 6 45.5C3 38 13 32.5 25 35L47 30Z"
    fill="var(--primary-container)"
    stroke="var(--on-surface)"
    stroke-opacity="0.45"
    stroke-width="1.2"
    stroke-linejoin="round"
  />
  <ellipse
    cx="18"
    cy="44"
    rx="8.5"
    ry="5.5"
    transform="rotate(10 18 44)"
    fill="var(--surface-container)"
    stroke="var(--on-surface)"
    stroke-opacity="0.45"
    stroke-width="1.1"
  />

  <!-- Themed pivot screw -->
  <circle
    cx="51"
    cy="31.2"
    r="3.2"
    fill="var(--on-primary-container)"
    stroke="var(--primary-container)"
    stroke-width="1"
  />
  <line
    x1="49.2"
    y1="30"
    x2="52.8"
    y2="32.4"
    stroke="var(--primary-container)"
    stroke-width="1"
    stroke-linecap="round"
  />
</svg>
