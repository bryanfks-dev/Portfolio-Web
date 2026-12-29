<script lang="ts" module>
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  import type { UnderlineVariant } from '#lib/components/icons/nav-underline.svelte';
  import { cn, tv, type VariantProps, type WithElementRef } from '#lib/utils';

  export const highlightedTextVariants = tv({
    base: 'absolute left-0 w-full',
    variants: {
      color: {
        primary: 'text-primary/75',
        solid: 'text-primary',
        secondary: 'text-secondary/75',
      },
      size: {
        sm: '-bottom-0.5 h-1.5',
        md: '-bottom-1 h-2.5',
        lg: '-bottom-1.5 h-3',
      },
    },
    defaultVariants: {
      color: 'primary',
      size: 'md',
    },
  });

  export type HighlightedTextVariant = UnderlineVariant;
  export type HighlightedTextColor = VariantProps<
    typeof highlightedTextVariants
  >['color'];
  export type HighlightedTextSize = VariantProps<
    typeof highlightedTextVariants
  >['size'];

  export type HighlightedTextProps = WithElementRef<
    HTMLAttributes<HTMLSpanElement>
  > & {
    variant?: HighlightedTextVariant;
    color?: HighlightedTextColor;
    size?: HighlightedTextSize;
    underlineClass?: string;
    children: Snippet;
  };
</script>

<script lang="ts">
  import NavUnderline from '#lib/components/icons/nav-underline.svelte';

  let {
    variant = 'arc',
    color = 'primary',
    size = 'md',
    ref = $bindable(null),
    class: className,
    underlineClass,
    children,
    ...restProps
  }: HighlightedTextProps = $props();
</script>

<span
  bind:this={ref}
  data-slot="highlighted-text"
  class={cn('relative inline-block', className)}
  {...restProps}
>
  {#if variant === 'marker'}
    <span class="relative z-10">{@render children()}</span>
    <NavUnderline
      variant="marker"
      class={cn(
        'text-on-primary-container/55 dark:text-primary/22 pointer-events-none absolute -inset-x-1.5 inset-y-0 h-full w-[calc(100%+0.75rem)] -rotate-1',
        underlineClass,
      )}
    />
  {:else}
    {@render children()}
    <NavUnderline
      {variant}
      class={cn(highlightedTextVariants({ color, size }), underlineClass)}
    />
  {/if}
</span>
