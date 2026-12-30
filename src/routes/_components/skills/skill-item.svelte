<script lang="ts">
  import type { SkillItem } from '#lib/types/skills';
  import { cn } from '#lib/utils';

  interface Props {
    skill: SkillItem;
    isPreferred: boolean;
  }

  let { skill, isPreferred }: Props = $props();
</script>

<skill.icon
  class={cn(
    'size-4 shrink-0',
    isPreferred
      ? 'text-primary'
      : 'text-outline dark:text-on-surface-variant',
    !isPreferred && 'skill-icon-capable',
  )}
/>
<span
  class={cn(
    isPreferred ? 'text-on-surface font-medium' : 'text-on-surface-variant',
  )}
>
  {#if skill.mobileName}
    <span class="md:hidden">{skill.mobileName}</span>
    <span class="hidden md:inline">{skill.name}</span>
  {:else}
    {skill.name}
  {/if}
</span>
