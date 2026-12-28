<script lang="ts" module>
  import type { HTMLAttributes } from 'svelte/elements';

  import { cn, tv, type VariantProps, type WithElementRef } from '#lib/utils';

  export const badgeVariants = tv({
    base: 'inline-flex items-center gap-1.5 rounded-xs border-2 px-2.5 py-1 font-mono text-mono-sm uppercase tracking-wider tabular-nums',
    variants: {
      variant: {
        primary:
          'border-light-primary/55 bg-light-primary/10 text-light-primary shadow-[2px_2px_0px_0px_rgba(128,96,0,0.18)]',
        error:
          'border-light-error/55 bg-light-error/10 text-light-error shadow-[2px_2px_0px_0px_rgba(128,96,0,0.16)]',
      },
      tilt: {
        left: '-rotate-2',
        right: 'rotate-2',
        none: '',
      },
    },
    defaultVariants: {
      variant: 'primary',
      tilt: 'left',
    },
  });

  export type BadgeVariant = VariantProps<typeof badgeVariants>['variant'];
  export type BadgeTilt = VariantProps<typeof badgeVariants>['tilt'];

  export type BadgeProps = WithElementRef<HTMLAttributes<HTMLSpanElement>> & {
    variant?: BadgeVariant;
    tilt?: BadgeTilt;
  };
</script>

<script lang="ts">
  let {
    class: className,
    variant = 'primary',
    tilt = 'left',
    ref = $bindable(null),
    children,
    ...restProps
  }: BadgeProps = $props();
</script>

<span
  bind:this={ref}
  data-slot="badge"
  class={cn(badgeVariants({ variant, tilt }), className)}
  {...restProps}
>
  {@render children?.()}
</span>
