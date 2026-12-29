<script lang="ts" module>
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  import type { UnderlineVariant } from '#lib/components/icons/nav-underline.svelte';
  import { cn, tv, type VariantProps, type WithElementRef } from '#lib/utils';

  export const underlinedTextVariants = tv({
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

  export type UnderlinedTextVariant = UnderlineVariant;
  export type UnderlinedTextColor = VariantProps<
    typeof underlinedTextVariants
  >['color'];
  export type UnderlinedTextSize = VariantProps<
    typeof underlinedTextVariants
  >['size'];

  export type UnderlinedTextProps = WithElementRef<
    HTMLAttributes<HTMLSpanElement>
  > & {
    variant?: UnderlinedTextVariant;
    color?: UnderlinedTextColor;
    size?: UnderlinedTextSize;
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
  }: UnderlinedTextProps = $props();
</script>

<span
  bind:this={ref}
  data-slot="underlined-text"
  class={cn('relative inline-block', className)}
  {...restProps}
>
  {@render children()}
  <NavUnderline
    {variant}
    class={cn(underlinedTextVariants({ color, size }), underlineClass)}
  />
</span>
