<script lang="ts">
  import type { SVGAttributes } from 'svelte/elements';

  import { cn } from '#lib/utils';

  interface Props extends SVGAttributes<SVGSVGElement> {}

  let { class: className, ...rest }: Props = $props();
</script>

<svg
  viewBox="0 0 112 88"
  fill="none"
  aria-hidden="true"
  class={cn('pointer-events-none', className)}
  {...rest}
>
  <!-- Soft shadow -->
  <rect
    x="10"
    y="10"
    width="94"
    height="70"
    rx="3"
    fill="rgba(var(--shadow-tint), 0.16)"
  />

  <!-- Index / blueprint card -->
  <rect
    x="6"
    y="6"
    width="94"
    height="70"
    rx="3"
    fill="var(--surface-container-lowest)"
    stroke="var(--outline-variant)"
    stroke-width="1.2"
  />
  <!-- Ruled header line -->
  <line
    x1="12"
    y1="19"
    x2="94"
    y2="19"
    stroke="var(--primary)"
    stroke-opacity="0.35"
    stroke-width="1"
  />
  <circle cx="14" cy="12.5" r="2" fill="var(--primary)" fill-opacity="0.65" />
  <line
    x1="20"
    y1="12.5"
    x2="54"
    y2="12.5"
    stroke="var(--on-surface)"
    stroke-opacity="0.45"
    stroke-width="1.4"
    stroke-linecap="round"
  />

  <!-- Architecture flow diagram: Gateway -> Service A / Service B -> Cache -->
  <rect
    x="14"
    y="35"
    width="18"
    height="16"
    rx="2"
    fill="var(--secondary-container)"
    stroke="var(--secondary)"
    stroke-width="1.2"
  />
  <rect
    x="46"
    y="25"
    width="20"
    height="13"
    rx="2"
    fill="var(--on-primary-container)"
    fill-opacity="0.55"
    stroke="var(--primary)"
    stroke-width="1.2"
  />
  <rect
    x="46"
    y="47"
    width="20"
    height="13"
    rx="2"
    fill="var(--on-primary-container)"
    fill-opacity="0.55"
    stroke="var(--primary)"
    stroke-width="1.2"
  />
  <rect
    x="78"
    y="35"
    width="15"
    height="16"
    rx="3"
    fill="var(--surface-container-high)"
    stroke="var(--outline)"
    stroke-width="1.2"
  />

  <!-- Connectors -->
  <path
    d="M32 43H39V31.5H46M39 43V53.5H46"
    stroke="var(--on-surface)"
    stroke-opacity="0.55"
    stroke-width="1.2"
    stroke-linecap="round"
    stroke-linejoin="round"
  />
  <path
    d="M66 31.5H72V43H78M66 53.5H72V43"
    stroke="var(--primary)"
    stroke-width="1.2"
    stroke-linecap="round"
    stroke-linejoin="round"
  />
</svg>
