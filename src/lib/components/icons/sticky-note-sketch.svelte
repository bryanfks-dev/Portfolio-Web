<script lang="ts">
  import type { SVGAttributes } from 'svelte/elements';

  import { cn } from '#lib/utils';

  interface Props extends SVGAttributes<SVGSVGElement> {}

  let { class: className, ...rest }: Props = $props();
</script>

<svg
  viewBox="0 0 96 96"
  fill="none"
  aria-hidden="true"
  class={cn('pointer-events-none', className)}
  {...rest}
>
  <!-- Soft shadow -->
  <path
    d="M12 16H86V84C86 84 74 87 68 87H12V16Z"
    fill="rgba(var(--shadow-tint), 0.16)"
  />

  <!-- Sticky note body with slight curled corner -->
  <path
    d="M8 10H84V68L68 84H8V10Z"
    fill="var(--on-primary-container)"
    fill-opacity="0.72"
    stroke="var(--primary-container)"
    stroke-width="1.2"
    stroke-linejoin="round"
  />
  <!-- Curled corner fold -->
  <path
    d="M68 84V68H84L68 84Z"
    fill="var(--secondary-container)"
    stroke="var(--primary-container)"
    stroke-width="1.1"
    stroke-linejoin="round"
  />
  <!-- Adhesive strip at top -->
  <rect
    x="8.6"
    y="10.6"
    width="74.8"
    height="11"
    fill="var(--primary)"
    fill-opacity="0.16"
  />

  <!-- Mini system-architecture diagram sketch -->
  <rect
    x="18"
    y="29"
    width="22"
    height="14"
    rx="2"
    stroke="var(--on-surface)"
    stroke-opacity="0.65"
    stroke-width="1.5"
  />
  <rect
    x="54"
    y="29"
    width="20"
    height="14"
    rx="2"
    stroke="var(--on-surface)"
    stroke-opacity="0.65"
    stroke-width="1.5"
  />
  <path
    d="M40 36H52M49 33L52 36L49 39"
    stroke="var(--primary)"
    stroke-width="1.5"
    stroke-linecap="round"
    stroke-linejoin="round"
  />
  <!-- Cylinder DB node below -->
  <ellipse
    cx="46"
    cy="57"
    rx="12"
    ry="4"
    stroke="var(--on-surface)"
    stroke-opacity="0.65"
    stroke-width="1.4"
  />
  <path
    d="M34 57V68C34 70.2 39.4 72 46 72C52.6 72 58 70.2 58 68V57"
    stroke="var(--on-surface)"
    stroke-opacity="0.65"
    stroke-width="1.4"
  />
  <path
    d="M29 43V50H46V53"
    stroke="var(--primary)"
    stroke-width="1.4"
    stroke-linecap="round"
    stroke-linejoin="round"
  />
</svg>
