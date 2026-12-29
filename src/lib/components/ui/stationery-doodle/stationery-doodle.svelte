<script lang="ts" module>
  import type { SVGAttributes } from 'svelte/elements';

  import { cn, tv, type VariantProps } from '#lib/utils';

  export const stationeryDoodleVariants = tv({
    base: 'pointer-events-none select-none',
    variants: {
      size: {
        sm: 'w-20 h-auto',
        md: 'w-28 h-auto',
        lg: 'w-34 h-auto',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  });

  export type StationeryDoodleVariant =
    | 'pencil'
    | 'tape'
    | 'scissors'
    | 'ruler'
    | 'technical-pen'
    | 'sticky-note'
    | 'blueprint-card'
    | 'schema-note'
    | 'compass'
    | 'highlighter';
  export type StationeryDoodleSize = VariantProps<
    typeof stationeryDoodleVariants
  >['size'];

  export type StationeryDoodleProps = SVGAttributes<SVGSVGElement> & {
    variant?: StationeryDoodleVariant;
    size?: StationeryDoodleSize;
  };
</script>

<script lang="ts">
  import BlueprintCardSketch from '#lib/components/icons/blueprint-card-sketch.svelte';
  import CompassSketch from '#lib/components/icons/compass-sketch.svelte';
  import HighlighterSketch from '#lib/components/icons/highlighter-sketch.svelte';
  import PencilSketch from '#lib/components/icons/pencil-sketch.svelte';
  import RulerSketch from '#lib/components/icons/ruler-sketch.svelte';
  import SchemaNoteSketch from '#lib/components/icons/schema-note-sketch.svelte';
  import ScissorsSketch from '#lib/components/icons/scissors-sketch.svelte';
  import StickyNoteSketch from '#lib/components/icons/sticky-note-sketch.svelte';
  import TapeSketch from '#lib/components/icons/tape-sketch.svelte';
  import TechnicalPenSketch from '#lib/components/icons/technical-pen-sketch.svelte';

  let {
    variant = 'pencil',
    size = 'md',
    class: className,
    ...restProps
  }: StationeryDoodleProps = $props();
</script>

{#if variant === 'tape'}
  <TapeSketch
    data-slot="stationery-doodle"
    class={cn(stationeryDoodleVariants({ size }), className)}
    {...restProps}
  />
{:else if variant === 'scissors'}
  <ScissorsSketch
    data-slot="stationery-doodle"
    class={cn(stationeryDoodleVariants({ size }), className)}
    {...restProps}
  />
{:else if variant === 'ruler'}
  <RulerSketch
    data-slot="stationery-doodle"
    class={cn(stationeryDoodleVariants({ size }), className)}
    {...restProps}
  />
{:else if variant === 'technical-pen'}
  <TechnicalPenSketch
    data-slot="stationery-doodle"
    class={cn(stationeryDoodleVariants({ size }), className)}
    {...restProps}
  />
{:else if variant === 'sticky-note'}
  <StickyNoteSketch
    data-slot="stationery-doodle"
    class={cn(stationeryDoodleVariants({ size }), className)}
    {...restProps}
  />
{:else if variant === 'blueprint-card'}
  <BlueprintCardSketch
    data-slot="stationery-doodle"
    class={cn(stationeryDoodleVariants({ size }), className)}
    {...restProps}
  />
{:else if variant === 'schema-note'}
  <SchemaNoteSketch
    data-slot="stationery-doodle"
    class={cn(stationeryDoodleVariants({ size }), className)}
    {...restProps}
  />
{:else if variant === 'compass'}
  <CompassSketch
    data-slot="stationery-doodle"
    class={cn(stationeryDoodleVariants({ size }), className)}
    {...restProps}
  />
{:else if variant === 'highlighter'}
  <HighlighterSketch
    data-slot="stationery-doodle"
    class={cn(stationeryDoodleVariants({ size }), className)}
    {...restProps}
  />
{:else}
  <PencilSketch
    data-slot="stationery-doodle"
    class={cn(stationeryDoodleVariants({ size }), className)}
    {...restProps}
  />
{/if}
