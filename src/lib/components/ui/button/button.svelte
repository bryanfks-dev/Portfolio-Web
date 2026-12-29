<script lang="ts" module>
  import type {
    HTMLAnchorAttributes,
    HTMLButtonAttributes,
  } from 'svelte/elements';

  import { cn, tv, type VariantProps, type WithElementRef } from '#lib/utils';

  export const buttonVariants = tv({
    base: 'group inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-transparent font-label text-label-lg transition-all duration-150 ease-state-change select-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0',
    variants: {
      variant: {
        default:
          'bg-primary border-on-surface/25 text-on-primary shadow-[3px_4px_0px_0px_rgba(var(--shadow-tint),0.22)] hover:-translate-y-0.5 hover:brightness-105 active:translate-x-[1px] active:translate-y-[2px] active:shadow-none',
        secondary:
          'bg-surface-container-lowest border-outline-variant/85 text-on-surface shadow-[3px_4px_0px_0px_rgba(var(--shadow-tint),0.12)] hover:-translate-y-0.5 hover:bg-surface-container-high hover:text-primary active:translate-x-[1px] active:translate-y-[2px] active:shadow-none',
        soft: 'bg-primary/15 border-primary/45 text-primary shadow-[2px_3px_0px_0px_rgba(var(--shadow-tint),0.18)] hover:-translate-y-0.5 hover:bg-primary hover:text-on-primary active:translate-x-[1px] active:translate-y-[2px] active:shadow-none',
        outline:
          'border-outline-variant/80 bg-surface-container-lowest text-on-surface shadow-[2px_2px_0px_0px_rgba(var(--shadow-tint),0.12)] hover:-translate-y-0.5 hover:bg-surface-container hover:text-primary active:translate-x-[1px] active:translate-y-[2px] active:shadow-none',
        ghost:
          'bg-transparent text-on-surface hover:bg-surface-container-high/60 hover:text-primary',
        destructive:
          'bg-error/10 border-error/35 text-error shadow-[2px_3px_0px_0px_rgba(186,26,26,0.14)] hover:-translate-y-0.5 hover:bg-error hover:text-on-error active:translate-x-[1px] active:translate-y-[2px] active:shadow-none',
        link: 'text-primary underline decoration-dashed decoration-primary/60 underline-offset-4 hover:decoration-primary',
      },
      size: {
        default: 'px-5 py-2.5',
        xs: 'h-6 gap-1 px-2.5 text-label-sm',
        sm: 'gap-1.5 px-3.5 py-2 text-label-sm',
        md: 'px-4 py-2 text-label-lg',
        lg: 'px-5 py-2.5 text-label-lg',
        icon: 'size-9 p-0',
        'icon-xs': 'size-6 p-0',
        'icon-sm': 'size-8 p-0',
        'icon-lg': 'size-10 p-0',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  });

  export type ButtonVariant = VariantProps<typeof buttonVariants>['variant'];
  export type ButtonSize = VariantProps<typeof buttonVariants>['size'];

  export type ButtonProps = WithElementRef<HTMLButtonAttributes> &
    WithElementRef<HTMLAnchorAttributes> & {
      variant?: ButtonVariant;
      size?: ButtonSize;
    };
</script>

<script lang="ts">
  let {
    class: className,
    variant = 'default',
    size = 'default',
    ref = $bindable(null),
    href = undefined,
    type = 'button',
    disabled,
    children,
    ...restProps
  }: ButtonProps = $props();
</script>

{#if href}
  <a
    bind:this={ref}
    data-slot="button"
    class={cn(buttonVariants({ variant, size }), className)}
    href={disabled ? undefined : href}
    aria-disabled={disabled}
    role={disabled ? 'link' : undefined}
    tabindex={disabled ? -1 : undefined}
    {...restProps}
  >
    {@render children?.()}
  </a>
{:else}
  <button
    bind:this={ref}
    data-slot="button"
    class={cn(buttonVariants({ variant, size }), className)}
    {type}
    {disabled}
    {...restProps}
  >
    {@render children?.()}
  </button>
{/if}
