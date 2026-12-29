<script lang="ts">
  import type { SVGAttributes } from 'svelte/elements';

  import { cn } from '#lib/utils';

  interface Props extends SVGAttributes<SVGSVGElement> {}

  let { class: className, ...rest }: Props = $props();
</script>

<svg
  viewBox="0 0 144 36"
  fill="none"
  aria-hidden="true"
  class={cn('pointer-events-none', className)}
  {...rest}
>
  <!-- Soft shadow -->
  <ellipse
    cx="72"
    cy="31"
    rx="64"
    ry="2.5"
    fill="rgba(var(--shadow-tint), 0.16)"
  />

  <!-- Ruler body -->
  <rect
    x="6"
    y="6"
    width="132"
    height="21"
    rx="2"
    fill="var(--secondary-container)"
    stroke="var(--secondary)"
    stroke-width="1.1"
  />
  <!-- Beveled top edge -->
  <rect
    x="7"
    y="6.8"
    width="130"
    height="5"
    fill="var(--surface-container-lowest)"
    fill-opacity="0.45"
  />
  <!-- Center scale groove -->
  <rect
    x="12"
    y="15"
    width="120"
    height="3.2"
    rx="1"
    fill="var(--primary)"
    fill-opacity="0.22"
  />

  <!-- Scale tick marks -->
  <path
    d="M14 6V13M20 6V10M26 6V10M32 6V13M38 6V10M44 6V10M50 6V13M56 6V10M62 6V10M68 6V13M74 6V10M80 6V10M86 6V13M92 6V10M98 6V10M104 6V13M110 6V10M116 6V10M122 6V13M128 6V10"
    stroke="var(--on-surface)"
    stroke-opacity="0.55"
    stroke-width="1"
    stroke-linecap="round"
  />
  <path
    d="M14 27V21M23 27V23M32 27V21M41 27V23M50 27V21M59 27V23M68 27V21M77 27V23M86 27V21M95 27V23M104 27V21M113 27V23M122 27V21"
    stroke="var(--on-surface)"
    stroke-opacity="0.4"
    stroke-width="0.9"
    stroke-linecap="round"
  />
</svg>
