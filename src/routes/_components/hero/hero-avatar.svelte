<script lang="ts">
  import type { Picture } from 'vite-imagetools';

  import { PortraitFrame } from '#lib/components/features/portrait';

  interface Props {
    src: Picture;
    hoverSrcs?: readonly Picture[];
    alt: string;
    class?: string;
  }

  let { src, hoverSrcs = [], alt, class: className }: Props = $props();
</script>

<PortraitFrame {src} {hoverSrcs} {alt} class={className} />
