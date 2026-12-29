<script lang="ts">
  import type { Picture } from 'vite-imagetools';

  import { TapeAccent } from '#lib/components/ui/tape-accent';

  interface Props {
    image: Picture;
    imageAlt: string;
  }

  let { image, imageAlt }: Props = $props();
</script>

<section
  class="px-gutter-lg lg:px-page-margin max-w-page mx-auto w-full pt-8 pb-6 md:pt-12 md:pb-10"
>
  <div
    class="group ease-surface-enter relative transition-transform duration-240 hover:rotate-0 md:rotate-[-0.4deg]"
  >
    <TapeAccent
      class="-top-2.5 left-10 z-10 h-5 w-20 -rotate-6 backdrop-blur-[1px]"
    />
    <TapeAccent
      class="-top-2.5 right-10 z-10 h-5 w-20 rotate-6 backdrop-blur-[1px]"
    />
    <enhanced:img
      src={image}
      alt={imageAlt}
      class="border-on-surface/15 h-52 w-full rounded-md border-2 object-cover shadow-[6px_6px_0px_0px_rgba(var(--shadow-tint),0.16)] md:h-72 lg:h-80"
    />
  </div>
</section>
