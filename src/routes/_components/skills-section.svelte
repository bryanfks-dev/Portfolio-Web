<script lang="ts">
  import { DashedLineCircleIcon, StarIcon } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';

  import { TapeAccent } from '#lib/components/ui/tape-accent';
  import { Card } from '#lib/components/ui/card';
  import { UnderlinedText } from '#lib/components/ui/underlined-text';
  import type { SkillCategory } from '#lib/data/skills';
  import { cn } from '#lib/utils';

  interface Props {
    categories: readonly SkillCategory[];
  }

  let { categories }: Props = $props();

  const tapeTilts = ['-rotate-2', 'rotate-2', 'rotate-1', '-rotate-1'] as const;
  const cardTilts = [
    'md:-rotate-1',
    'md:rotate-1',
    'md:-rotate-1',
    'md:rotate-1',
  ] as const;
</script>

<section id="skills" class="border-outline-variant/40 border-t">
  <div class="px-gutter-lg lg:px-page-margin max-w-page mx-auto py-16">
    <div
      class="gap-gutter-md mb-10 flex flex-col justify-between sm:flex-row sm:items-end"
    >
      <div>
        <h2
          class="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface"
        >
          <UnderlinedText>Tools</UnderlinedText>
          of the Trade
        </h2>
        <p class="font-body text-body-md text-on-surface-variant mt-1">
          Languages, storage engines, and infrastructure tools I work with
          daily.
        </p>
      </div>

      <div
        class="flex shrink-0 flex-wrap items-center gap-3"
        aria-label="Skill proficiency legend"
      >
        <span
          class="bg-on-primary-container/30 border-on-surface/20 dark:bg-primary/15 dark:border-primary/40 font-label text-label-sm text-on-surface inline-flex -rotate-2 items-center gap-1.5 rounded-sm border px-2.5 py-1 shadow-[2px_2px_0px_0px_rgba(var(--shadow-tint),0.16)]"
        >
          <HugeiconsIcon
            icon={StarIcon}
            size={14}
            class="text-primary shrink-0"
          />
          <span>Preferred</span>
        </span>
        <span
          class="border-outline-variant bg-surface-container/35 dark:border-outline/55 dark:bg-surface-container-high/55 font-label text-label-sm text-on-surface-variant inline-flex rotate-2 items-center gap-1.5 rounded-sm border border-dashed px-2.5 py-1"
        >
          <HugeiconsIcon
            icon={DashedLineCircleIcon}
            size={14}
            class="text-outline dark:text-on-surface-variant shrink-0"
          />
          <span>Capable</span>
        </span>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-6 pt-2 md:grid-cols-2 lg:grid-cols-3">
      {#each categories as category, categoryIndex (category.id)}
        <Card
          class={cn(
            'group h-full [filter:drop-shadow(4px_4px_0px_rgba(var(--shadow-tint),0.16))] dark:[filter:drop-shadow(4px_4px_0px_rgba(var(--shadow-tint),0.24))] ease-surface-enter transition-all duration-240 hover:-translate-y-1 hover:rotate-0',
            cardTilts[categoryIndex % cardTilts.length],
          )}
          surfaceClass="gap-3.5 p-5 pt-6"
        >
          {#snippet accent()}
            <TapeAccent
              class={cn(
                '-top-2.5 left-1/2 z-20 h-5 w-16 -translate-x-1/2 bg-on-primary-container/45 dark:bg-primary/25 backdrop-blur-[1px]',
                tapeTilts[categoryIndex % tapeTilts.length],
              )}
            />
          {/snippet}
          <div
            class="border-outline-variant/70 border-b border-dashed pb-2.5"
          >
            <h3 class="font-headline text-title-md text-primary">
              {category.title}
            </h3>
          </div>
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
                        skillIndex % 2 === 0
                          ? 'hover:-rotate-1'
                          : 'hover:rotate-1',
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
        </Card>
      {/each}
    </div>
  </div>
</section>
