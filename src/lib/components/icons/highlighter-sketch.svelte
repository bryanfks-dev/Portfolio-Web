<script lang="ts">
  import type { SVGAttributes } from 'svelte/elements';

  import { cn } from '#lib/utils';

  interface Props extends SVGAttributes<SVGSVGElement> {}

  let { class: className, ...rest }: Props = $props();
</script>

<svg
  viewBox="0 0 124 34"
  fill="none"
  aria-hidden="true"
  class={cn('pointer-events-none', className)}
  {...rest}
>
  <!-- Soft shadow -->
  <ellipse
    cx="62"
    cy="30"
    rx="52"
    ry="2.2"
    fill="rgba(var(--shadow-tint), 0.16)"
  />

  <!-- End plug -->
  <rect
    x="6"
    y="8"
    width="9"
    height="16"
    rx="2.5"
    fill="var(--primary)"
    stroke="var(--on-surface)"
    stroke-opacity="0.45"
    stroke-width="1.1"
  />

  <!-- Chunky barrel -->
  <rect
    x="14"
    y="6.5"
    width="66"
    height="19"
    rx="2"
    fill="var(--surface-container-lowest)"
    stroke="var(--outline)"
    stroke-width="1.1"
  />
  <!-- Accent stripe -->
  <rect
    x="20"
    y="11"
    width="48"
    height="10"
    rx="1.5"
    fill="var(--on-primary-container)"
    fill-opacity="0.6"
  />
  <line
    x1="20"
    y1="9"
    x2="74"
    y2="9"
    stroke="var(--surface-container-lowest)"
    stroke-opacity="0.7"
    stroke-width="1.2"
    stroke-linecap="round"
  />

  <!-- Collar -->
  <path
    d="M80 7.5L96 10.5V21.5L80 24.5V7.5Z"
    fill="var(--primary)"
    stroke="var(--on-surface)"
    stroke-opacity="0.45"
    stroke-width="1.1"
    stroke-linejoin="round"
  />

  <!-- Chisel felt tip -->
  <polygon
    points="96,12 114,10 112,22 96,20"
    fill="var(--on-primary-container)"
    stroke="var(--primary)"
    stroke-width="1.1"
    stroke-linejoin="round"
  />
</svg>
