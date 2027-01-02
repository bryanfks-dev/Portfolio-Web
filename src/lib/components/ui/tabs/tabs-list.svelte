<script lang="ts" module>
  import { tv, type VariantProps } from 'tailwind-variants';

  export const tabsListVariants = tv({
    base: 'group/tabs-list inline-flex w-fit flex-wrap items-center justify-start rounded-xs border border-dashed p-1.5 text-on-surface-variant sm:p-2 group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col',
    variants: {
      variant: {
        default:
          'bg-surface-container-lowest dark:bg-surface-container-low border-outline-variant/70 dark:border-outline/25 gap-1.5 shadow-[4px_4px_0px_0px_rgba(var(--shadow-tint),0.14)] hover:shadow-[7px_7px_0px_0px_rgba(var(--shadow-tint),0.30)] dark:shadow-[4px_4px_0px_0px_rgba(var(--shadow-tint),0.22)] dark:hover:shadow-[7px_7px_0px_0px_rgba(var(--shadow-tint),0.42)] sm:gap-2',
        line: 'gap-1 border-transparent bg-transparent p-0 sm:p-0',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  });

  export type TabsListVariant = VariantProps<
    typeof tabsListVariants
  >['variant'];
</script>

<script lang="ts">
  import { Tabs as TabsPrimitive } from 'bits-ui';

  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    variant = 'default',
    class: className,
    ...restProps
  }: TabsPrimitive.ListProps & {
    variant?: TabsListVariant;
  } = $props();
</script>

<TabsPrimitive.List
  bind:ref
  data-slot="tabs-list"
  data-variant={variant}
  class={cn(tabsListVariants({ variant }), className)}
  {...restProps}
/>
