<script lang="ts">
  import type { SVGAttributes } from 'svelte/elements';

  import { cn } from '#lib/utils';

  interface Props extends SVGAttributes<SVGSVGElement> {}

  let { class: className, ...rest }: Props = $props();
</script>

<svg
  viewBox="0 0 112 64"
  fill="none"
  aria-hidden="true"
  class={cn('pointer-events-none', className)}
  {...rest}
>
  <!-- Soft shadow -->
  <ellipse
    cx="32"
    cy="56"
    rx="25"
    ry="4"
    fill="rgba(var(--shadow-tint), 0.16)"
  />

  <!-- Tape roll -->
  <circle
    cx="30"
    cy="31"
    r="24"
    fill="var(--secondary-container)"
    stroke="var(--secondary)"
    stroke-width="1.2"
  />
  <circle
    cx="30"
    cy="31"
    r="20"
    stroke="var(--on-primary-container)"
    stroke-opacity="0.55"
    stroke-width="0.9"
    stroke-dasharray="3 2"
  />

  <!-- Cardboard inner core -->
  <circle
    cx="30"
    cy="31"
    r="10.5"
    fill="var(--primary-container)"
    fill-opacity="0.45"
    stroke="var(--secondary)"
    stroke-width="1.1"
  />
  <circle cx="30" cy="31" r="8.2" fill="var(--surface-container)" />

  <!-- Peeling torn tape strip -->
  <path
    d="M37 8.5L103 8.5L99.5 13.5L104.5 18.5L100 23.5L103.5 27.5H51.5C47 22 42 15 37 8.5Z"
    fill="var(--on-primary-container)"
    fill-opacity="0.55"
    stroke="var(--secondary)"
    stroke-width="1.1"
    stroke-linejoin="round"
  />
  <!-- Crease & sheen -->
  <path
    d="M44 12H94"
    stroke="var(--surface-container-lowest)"
    stroke-width="1.4"
    stroke-opacity="0.7"
    stroke-linecap="round"
  />
  <path
    d="M52 16L49 24M66 15L63 24"
    stroke="var(--secondary)"
    stroke-width="0.8"
    stroke-opacity="0.5"
    stroke-linecap="round"
  />
</svg>
