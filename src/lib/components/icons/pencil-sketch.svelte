<script lang="ts">
  import type { SVGAttributes } from 'svelte/elements';

  import { cn } from '#lib/utils';

  interface Props extends SVGAttributes<SVGSVGElement> {}

  let { class: className, ...rest }: Props = $props();
</script>

<svg
  viewBox="0 0 120 32"
  fill="none"
  aria-hidden="true"
  class={cn('pointer-events-none', className)}
  {...rest}
>
  <!-- Soft contact shadow -->
  <ellipse
    cx="60"
    cy="28"
    rx="52"
    ry="2.2"
    fill="rgba(var(--shadow-tint), 0.18)"
  />

  <!-- Eraser -->
  <path
    d="M6 10.5C6 8 8 6.5 10.5 6.5H19V25.5H10.5C8 25.5 6 24 6 21.5V10.5Z"
    fill="var(--error-container)"
    stroke="var(--error)"
    stroke-width="1"
  />
  <path
    d="M8.5 9H17.5"
    stroke="var(--on-error)"
    stroke-width="1.4"
    stroke-opacity="0.7"
    stroke-linecap="round"
  />

  <!-- Metal ferrule -->
  <rect
    x="18"
    y="6.5"
    width="11"
    height="19"
    fill="var(--surface-container-highest)"
    stroke="var(--outline)"
    stroke-width="0.9"
  />
  <line
    x1="21"
    y1="6.8"
    x2="21"
    y2="25.2"
    stroke="var(--outline)"
    stroke-width="0.9"
  />
  <line
    x1="24"
    y1="6.8"
    x2="24"
    y2="25.2"
    stroke="var(--surface-container-lowest)"
    stroke-width="0.9"
  />
  <line
    x1="26.5"
    y1="6.8"
    x2="26.5"
    y2="25.2"
    stroke="var(--outline)"
    stroke-width="0.9"
  />

  <!-- Hexagonal themed body (3 facets) -->
  <rect
    x="29"
    y="6.5"
    width="56"
    height="6.3"
    fill="var(--on-primary-container)"
  />
  <rect x="29" y="12.8" width="56" height="6.4" fill="var(--primary)" />
  <rect
    x="29"
    y="19.2"
    width="56"
    height="6.3"
    fill="var(--primary-container)"
  />
  <rect
    x="29"
    y="6.5"
    width="56"
    height="19"
    stroke="var(--on-surface)"
    stroke-opacity="0.45"
    stroke-width="0.9"
  />

  <!-- Sharpened wood cone -->
  <polygon
    points="85,6.5 113,16 85,25.5"
    fill="var(--secondary-container)"
    stroke="var(--secondary)"
    stroke-width="0.9"
    stroke-linejoin="round"
  />
  <path
    d="M85 11.5L96 13.5M85 20.5L94 18.8"
    stroke="var(--secondary)"
    stroke-opacity="0.6"
    stroke-width="0.7"
    stroke-linecap="round"
  />

  <!-- Graphite tip -->
  <polygon points="103,12.6 113,16 103,19.4" fill="var(--on-surface)" />
  <path
    d="M104 14.5L110.5 16"
    stroke="var(--outline)"
    stroke-width="0.9"
    stroke-linecap="round"
  />
</svg>
