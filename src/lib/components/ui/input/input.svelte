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
      'w-full min-w-0 px-3.5 py-2.5 rounded-sm bg-surface-container-lowest border border-outline-variant/50 text-on-surface font-body text-body-md placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none aria-invalid:border-error aria-invalid:focus:border-error aria-invalid:focus:ring-error file:inline-flex file:border-0 file:bg-transparent file:text-on-surface file:text-label-lg disabled:cursor-not-allowed disabled:opacity-50',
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
      'w-full min-w-0 px-3.5 py-2.5 rounded-sm bg-surface-container-lowest border border-outline-variant/50 text-on-surface font-body text-body-md placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none aria-invalid:border-error aria-invalid:focus:border-error aria-invalid:focus:ring-error disabled:cursor-not-allowed disabled:opacity-50',
      className,
    )}
    {type}
    bind:value
    {...restProps}
  />
{/if}
