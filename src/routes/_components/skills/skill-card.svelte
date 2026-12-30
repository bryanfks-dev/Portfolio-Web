<script lang="ts">
  import * as Card from '#lib/components/ui/card';
  import { HighlightedText } from '#lib/components/ui/highlighted-text';
  import { TapeAccent } from '#lib/components/ui/tape-accent';
  import type { SkillCategory } from '#lib/types/skills';
  import { cn } from '#lib/utils';

  import SkillItem from './skill-item.svelte';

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
    class="border-outline-variant/70 dark:border-outline/25 gap-0 border-b border-dashed pb-2.5"
  >
    <Card.Title class="font-headline text-title-md text-primary">
      <h3>{category.title}</h3>
    </Card.Title>
  </Card.Header>
  <Card.Content>
    <ul
      class="font-label text-label-sm flex flex-wrap items-center gap-x-5 gap-y-3"
    >
      {#each category.skills as skill, skillIndex (skill.id)}
        {@const isPreferred = skill.proficiency === 'preferred'}
        <li
          title={isPreferred ? 'Preferred' : 'Capable'}
          class={cn(
            'ease-state-change transition-transform duration-150 hover:-translate-y-0.5',
            isPreferred
              ? cn(
                  'mx-1',
                  skillIndex % 2 === 0 ? 'hover:-rotate-1' : 'hover:rotate-1',
                )
              : 'border-outline-variant bg-surface-container/35 dark:border-outline/55 dark:bg-surface-container-high/55 inline-flex items-center gap-1.5 rounded-sm border border-dashed px-2.5 py-1',
          )}
        >
          {#if isPreferred}
            <HighlightedText variant="marker">
              <span class="inline-flex items-center gap-1.5 px-1 py-0.5">
                <SkillItem {skill} {isPreferred} />
              </span>
            </HighlightedText>
          {:else}
            <SkillItem {skill} {isPreferred} />
          {/if}
        </li>
      {/each}
    </ul>
  </Card.Content>
</Card.Root>
