<script lang="ts">
  import type { SVGAttributes } from 'svelte/elements';

  import SlashSketch from '#lib/components/icons/slash-sketch.svelte';
  import { cn } from '#lib/utils';

  interface Props extends SVGAttributes<SVGSVGElement> {}

  let { class: className, ...restProps }: Props = $props();
</script>

<SlashSketch
  data-slot="sketch-separator"
  aria-hidden="true"
  class={cn(
    'mx-1.5 inline-block h-[0.85em] w-auto shrink-0 translate-y-[0.06em] text-current opacity-55',
    className,
  )}
  {...restProps}
/>
