<script lang="ts">
  import * as Card from '#lib/components/ui/card';
  import { TapeAccent } from '#lib/components/ui/tape-accent';
  import type { SkillCategory } from '#lib/data/skills';
  import { cn } from '#lib/utils';

  interface Props {
    category: SkillCategory;
    index: number;
  }

  let { category, index }: Props = $props();

  const tapeTilts = ['-rotate-2', 'rotate-2', 'rotate-1', '-rotate-1'] as const;
  const cardTilts = [
    'md:-rotate-1',
    'md:rotate-1',
    'md:-rotate-1',
    'md:rotate-1',
  ] as const;

  const tapeTilt = $derived(tapeTilts[index % tapeTilts.length]);
  const cardTilt = $derived(cardTilts[index % cardTilts.length]);
</script>

<Card.Root
  class={cn(
    'group h-full filter-[drop-shadow(4px_4px_0px_rgba(var(--shadow-tint),0.16))] dark:filter-[drop-shadow(4px_4px_0px_rgba(var(--shadow-tint),0.24))] ease-surface-enter transition-all duration-240 hover:-translate-y-1 hover:rotate-0',
    cardTilt,
  )}
  surfaceClass="gap-3.5 p-5 pt-6"
>
  {#snippet accent()}
    <TapeAccent
      class={cn(
        '-top-2.5 left-1/2 z-20 h-5 w-16 -translate-x-1/2 bg-on-primary-container/45 dark:bg-primary/25 backdrop-blur-[1px]',
        tapeTilt,
      )}
    />
  {/snippet}
  <Card.Header
    class="border-outline-variant/70 gap-0 rounded-none border-b border-dashed px-0 [.border-b]:pb-2.5"
  >
    <Card.Title class="font-headline text-title-md text-primary">
      <h3>{category.title}</h3>
    </Card.Title>
  </Card.Header>
  <Card.Content class="px-0">
    <ul class="font-label text-label-sm flex flex-wrap gap-2">
      {#each category.skills as skill, skillIndex (skill.id)}
        {@const isPreferred = skill.proficiency === 'preferred'}
        <li
          title={isPreferred ? 'Preferred' : 'Capable'}
          class={cn(
            'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm transition-transform duration-150 ease-state-change hover:-translate-y-0.5',
            isPreferred
              ? cn(
                  'bg-on-primary-container/30 border border-on-surface/20 dark:bg-primary/15 dark:border-primary/40 shadow-[2px_2px_0px_0px_rgba(var(--shadow-tint),0.16)]',
                  skillIndex % 2 === 0 ? 'hover:-rotate-1' : 'hover:rotate-1',
                )
              : 'border border-dashed border-outline-variant bg-surface-container/35 dark:border-outline/55 dark:bg-surface-container-high/55',
          )}
        >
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
              isPreferred
                ? 'text-on-surface font-medium'
                : 'text-on-surface-variant',
            )}
          >
            {#if skill.mobileName}
              <span class="md:hidden">{skill.mobileName}</span>
              <span class="hidden md:inline">{skill.name}</span>
            {:else}
              {skill.name}
            {/if}
          </span>
        </li>
      {/each}
    </ul>
  </Card.Content>
</Card.Root>
