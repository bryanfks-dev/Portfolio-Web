<script lang="ts">
  import type {
    HTMLInputAttributes,
    HTMLInputTypeAttribute,
  } from 'svelte/elements';

  import { cn, type WithElementRef } from '#lib/utils';

  type InputType = Exclude<HTMLInputTypeAttribute, 'file'>;

  type Props = WithElementRef<
    Omit<HTMLInputAttributes, 'type'> &
      (
        | { type: 'file'; files?: FileList | null }
        | { type?: InputType; files?: undefined }
      )
  >;

  let {
    ref = $bindable(null),
    value = $bindable(),
    type,
    files = $bindable(),
    class: className,
    'data-slot': dataSlot = 'input',
    ...restProps
  }: Props = $props();
</script>

{#if type === 'file'}
  <input
    bind:this={ref}
    data-slot={dataSlot}
    class={cn(
      'w-full min-w-0 px-3.5 py-2.5 rounded-sm bg-light-surface-container-lowest border border-light-outline-variant/50 text-light-on-surface font-body text-body-md placeholder:text-light-outline transition-colors duration-150 ease-state-change focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none file:inline-flex file:border-0 file:bg-transparent file:text-light-on-surface file:text-label-lg disabled:cursor-not-allowed disabled:opacity-50',
      className,
    )}
    type="file"
    bind:files
    bind:value
    {...restProps}
  />
{:else}
  <input
    bind:this={ref}
    data-slot={dataSlot}
    class={cn(
      'w-full min-w-0 px-3.5 py-2.5 rounded-sm bg-light-surface-container-lowest border border-light-outline-variant/50 text-light-on-surface font-body text-body-md placeholder:text-light-outline transition-colors duration-150 ease-state-change focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none disabled:cursor-not-allowed disabled:opacity-50',
      className,
    )}
    {type}
    bind:value
    {...restProps}
  />
{/if}
