<script lang="ts">
  import type { Snippet } from 'svelte';

  import NavUnderline from '#lib/components/icons/nav-underline.svelte';
  import { cn } from '#lib/utils';

  export interface UnderlinedTextProps {
    size?: 'md' | 'lg';
    class?: string;
    children: Snippet;
  }

  let { size = 'md', class: className, children }: UnderlinedTextProps =
    $props();
</script>

<span class={cn('relative inline-block', className)}>
  {@render children()}
  <NavUnderline
    class={cn(
      'text-light-primary/75 absolute left-0 w-full',
      size === 'lg' ? '-bottom-1.5 h-3' : '-bottom-1 h-2.5',
    )}
  />
</span>
