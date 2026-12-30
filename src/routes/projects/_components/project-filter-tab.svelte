<script lang="ts">
  import * as Tabs from '#lib/components/ui/tabs';
  import type { ProjectCategoryId } from '#lib/types/projects';
  import { cn } from '#lib/utils';

  interface Props {
    value: ProjectCategoryId;
    label: string;
    count: number;
    active: boolean;
    class?: string;
  }

  let { value, label, count, active, class: className }: Props = $props();
</script>

<Tabs.Trigger
  {value}
  class={cn('ease-state-change transition-all duration-150', className)}
>
  <span>{label}</span>
  <span
    class={cn(
      'text-mono-sm rounded-[2px] px-1.5 py-0.5 font-mono tabular-nums',
      active
        ? 'bg-secondary-container text-on-secondary-container'
        : 'bg-surface-container text-outline',
    )}
  >
    {count}
  </span>
</Tabs.Trigger>
