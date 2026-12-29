<script lang="ts">
  import type { SkillItem } from '#lib/types/skills';
  import { cn } from '#lib/utils';

  interface Props {
    skill: SkillItem;
    isPreferred: boolean;
  }

  let { skill, isPreferred }: Props = $props();
</script>

<img
  src={`https://cdn.simpleicons.org/${skill.iconSlug}/${isPreferred ? '574500' : '63605A'}`}
  alt=""
  width="16"
  height="16"
  class={cn(
    'size-4 shrink-0 dark:hidden',
    !isPreferred && 'skill-icon-capable',
  )}
/>
<img
  src={`https://cdn.simpleicons.org/${skill.iconSlug}/${isPreferred ? 'F2CA50' : 'B8B4AC'}`}
  alt=""
  width="16"
  height="16"
  class="hidden size-4 shrink-0 dark:block"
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
