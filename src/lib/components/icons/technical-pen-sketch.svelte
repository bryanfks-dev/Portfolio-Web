<script lang="ts">
  import type { SVGAttributes } from 'svelte/elements';

  import { cn } from '#lib/utils';

  interface Props extends SVGAttributes<SVGSVGElement> {}

  let { class: className, ...rest }: Props = $props();
</script>

<svg
  viewBox="0 0 132 32"
  fill="none"
  aria-hidden="true"
  class={cn('pointer-events-none', className)}
  {...rest}
>
  <!-- Soft shadow -->
  <ellipse
    cx="66"
    cy="28"
    rx="56"
    ry="2.2"
    fill="rgba(var(--shadow-tint), 0.16)"
  />

  <!-- End cap -->
  <rect
    x="6"
    y="10.5"
    width="8"
    height="11"
    rx="2"
    fill="var(--primary)"
    stroke="var(--on-surface)"
    stroke-opacity="0.45"
    stroke-width="1"
  />

  <!-- Main barrel -->
  <rect
    x="14"
    y="9.5"
    width="66"
    height="13"
    rx="1.5"
    fill="var(--on-surface)"
    fill-opacity="0.85"
    stroke="var(--on-surface)"
    stroke-width="1"
  />
  <!-- Barrel highlight -->
  <line
    x1="16"
    y1="12.2"
    x2="78"
    y2="12.2"
    stroke="var(--surface-container-lowest)"
    stroke-opacity="0.35"
    stroke-width="1.3"
    stroke-linecap="round"
  />

  <!-- Pocket clip -->
  <path
    d="M18 9.5H52C53.5 9.5 54.5 8 54.5 6.8C54.5 5.6 53.5 5 52 5H20"
    stroke="var(--surface-container-highest)"
    stroke-width="1.8"
    stroke-linecap="round"
  />

  <!-- Accent ring -->
  <rect x="76" y="9.5" width="4" height="13" fill="var(--primary)" />

  <!-- Knurled metal grip -->
  <rect
    x="80"
    y="10"
    width="18"
    height="12"
    fill="var(--surface-container-highest)"
    stroke="var(--outline)"
    stroke-width="0.9"
  />
  <path
    d="M83 10.5V21.5M86 10.5V21.5M89 10.5V21.5M92 10.5V21.5M95 10.5V21.5"
    stroke="var(--outline)"
    stroke-opacity="0.55"
    stroke-width="0.9"
  />

  <!-- Drafting cone & fine needle nib -->
  <polygon
    points="98,10 114,13.8 114,18.2 98,22"
    fill="var(--surface-container-highest)"
    stroke="var(--outline)"
    stroke-width="0.9"
    stroke-linejoin="round"
  />
  <rect x="114" y="14.6" width="8" height="2.8" fill="var(--outline)" />
  <line
    x1="122"
    y1="16"
    x2="127"
    y2="16"
    stroke="var(--on-surface)"
    stroke-width="1.3"
    stroke-linecap="round"
  />
</svg>
