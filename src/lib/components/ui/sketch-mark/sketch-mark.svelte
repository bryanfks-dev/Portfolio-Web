<script lang="ts" module>
  import type { SVGAttributes } from 'svelte/elements';

  import { cn, tv, type VariantProps } from '#lib/utils';

  export const sketchMarkVariants = tv({
    base: 'inline-block shrink-0 align-baseline',
    variants: {
      color: {
        primary: 'text-primary',
        secondary: 'text-secondary',
        surface: 'text-on-surface',
      },
      size: {
        sm: 'h-[0.75em] w-auto',
        md: 'h-[0.88em] w-auto',
        lg: 'h-[1.05em] w-auto',
      },
      tilt: {
        left: '-rotate-6',
        right: 'rotate-6',
        none: '',
      },
    },
    defaultVariants: {
      color: 'primary',
      size: 'md',
      tilt: 'right',
    },
  });

  export type SketchMarkVariant =
    | 'exclamation'
    | 'question'
    | 'hash'
    | 'asterisk';
  export type SketchMarkColor = VariantProps<
    typeof sketchMarkVariants
  >['color'];
  export type SketchMarkSize = VariantProps<typeof sketchMarkVariants>['size'];
  export type SketchMarkTilt = VariantProps<typeof sketchMarkVariants>['tilt'];

  export type SketchMarkProps = SVGAttributes<SVGSVGElement> & {
    variant?: SketchMarkVariant;
    color?: SketchMarkColor;
    size?: SketchMarkSize;
    tilt?: SketchMarkTilt;
  };
</script>

<script lang="ts">
  import AsteriskSketch from '#lib/components/icons/asterisk-sketch.svelte';
  import ExclamationSketch from '#lib/components/icons/exclamation-sketch.svelte';
  import HashSketch from '#lib/components/icons/hash-sketch.svelte';
  import QuestionMarkSketch from '#lib/components/icons/question-mark-sketch.svelte';

  let {
    variant = 'exclamation',
    color = 'primary',
    size = 'md',
    tilt = 'right',
    class: className,
    ...restProps
  }: SketchMarkProps = $props();
</script>

{#if variant === 'question'}
  <QuestionMarkSketch
    data-slot="sketch-mark"
    class={cn(sketchMarkVariants({ color, size, tilt }), className)}
    {...restProps}
  />
{:else if variant === 'hash'}
  <HashSketch
    data-slot="sketch-mark"
    class={cn(sketchMarkVariants({ color, size, tilt }), className)}
    {...restProps}
  />
{:else if variant === 'asterisk'}
  <AsteriskSketch
    data-slot="sketch-mark"
    class={cn(sketchMarkVariants({ color, size, tilt }), className)}
    {...restProps}
  />
{:else}
  <ExclamationSketch
    data-slot="sketch-mark"
    class={cn(sketchMarkVariants({ color, size, tilt }), className)}
    {...restProps}
  />
{/if}
