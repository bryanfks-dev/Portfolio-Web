<script lang="ts">
  import type { SVGAttributes } from 'svelte/elements';

  import { cn } from '#lib/utils';

  interface Props extends SVGAttributes<SVGSVGElement> {}

  let { class: className, ...rest }: Props = $props();
</script>

<svg
  viewBox="0 0 76 112"
  fill="none"
  aria-hidden="true"
  class={cn('pointer-events-none', className)}
  {...rest}
>
  <!-- Soft shadow -->
  <ellipse
    cx="38"
    cy="103"
    rx="24"
    ry="3"
    fill="rgba(var(--shadow-tint), 0.14)"
  />

  <!-- Top handle knob -->
  <rect
    x="35"
    y="6"
    width="6"
    height="12"
    rx="2"
    fill="var(--surface-container-highest)"
    stroke="var(--outline)"
    stroke-width="1.1"
  />

  <!-- Left & right steel legs -->
  <path
    d="M34 26L14 96L19 96L37 32"
    fill="var(--surface-container-highest)"
    stroke="var(--outline)"
    stroke-width="1.1"
    stroke-linejoin="round"
  />
  <path
    d="M42 26L62 96L57 96L39 32"
    fill="var(--outline-variant)"
    stroke="var(--outline)"
    stroke-width="1.1"
    stroke-linejoin="round"
  />

  <!-- Needle point & graphite lead -->
  <line
    x1="15"
    y1="96"
    x2="13"
    y2="102"
    stroke="var(--on-surface)"
    stroke-width="1.3"
    stroke-linecap="round"
  />
  <rect
    x="56"
    y="86"
    width="6"
    height="10"
    rx="1"
    transform="rotate(-14 56 86)"
    fill="var(--primary)"
    stroke="var(--on-surface)"
    stroke-opacity="0.45"
    stroke-width="1"
  />
  <line
    x1="60.5"
    y1="96"
    x2="62.5"
    y2="102"
    stroke="var(--on-surface)"
    stroke-width="1.4"
    stroke-linecap="round"
  />

  <!-- Adjustment crossbar & wheel -->
  <line
    x1="21"
    y1="58"
    x2="55"
    y2="58"
    stroke="var(--outline)"
    stroke-width="1.4"
    stroke-linecap="round"
  />
  <rect
    x="35"
    y="54"
    width="6"
    height="8"
    rx="1"
    fill="var(--primary)"
    stroke="var(--on-surface)"
    stroke-opacity="0.45"
    stroke-width="0.9"
  />

  <!-- Hinge head -->
  <circle
    cx="38"
    cy="25"
    r="7"
    fill="var(--primary-container)"
    stroke="var(--on-surface)"
    stroke-opacity="0.5"
    stroke-width="1.2"
  />
  <circle cx="38" cy="25" r="2.5" fill="var(--on-primary-container)" />
</svg>
