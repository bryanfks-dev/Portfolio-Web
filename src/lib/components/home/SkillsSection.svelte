<script lang="ts">
  import { DashedLineCircleIcon, StarIcon } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';

  import NavUnderline from '#lib/components/icons/NavUnderline.svelte';
  import type { SkillCategory } from '#lib/data/skills';
  import { cn } from '#lib/utils';

  interface Props {
    categories: readonly SkillCategory[];
  }

  let { categories }: Props = $props();

  const tapeTilts = ['-rotate-2', 'rotate-2', 'rotate-1', '-rotate-1'] as const;
</script>

<section id="skills" class="border-light-outline-variant/40 border-t">
  <div class="md:px-gutter-xl mx-auto max-w-300 px-5 py-12 lg:py-16">
    <div
      class="md:gap-gutter-md mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end lg:mb-10"
    >
      <div>
        <h2
          class="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface"
        >
          <span class="relative inline-block">
            Tools
            <NavUnderline
              class="text-light-primary/75 absolute -bottom-1 left-0 h-2.5 w-full"
            />
          </span>
          of the Trade
        </h2>
        <p class="font-body text-body-md text-light-on-surface-variant mt-1">
          Languages, storage engines, and infrastructure tools I work with
          daily.
        </p>
      </div>

      <div
        class="flex shrink-0 flex-wrap items-center gap-3"
        aria-label="Skill proficiency legend"
      >
        <span
          class="bg-light-on-primary-container/30 border-light-on-surface/20 font-label text-label-sm text-light-on-surface inline-flex -rotate-2 items-center gap-1.5 rounded-sm border px-2.5 py-1 shadow-[2px_2px_0px_0px_rgba(115,92,0,0.16)]"
        >
          <HugeiconsIcon
            icon={StarIcon}
            size={14}
            className="text-light-primary shrink-0"
          />
          <span>Preferred</span>
        </span>
        <span
          class="border-light-outline-variant bg-light-surface-container/35 font-label text-label-sm text-light-on-surface-variant inline-flex rotate-2 items-center gap-1.5 rounded-sm border border-dashed px-2.5 py-1"
        >
          <HugeiconsIcon
            icon={DashedLineCircleIcon}
            size={14}
            className="text-light-outline shrink-0"
          />
          <span>Capable</span>
        </span>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-6 pt-2 md:grid-cols-2">
      {#each categories as category, categoryIndex (category.id)}
        <div
          class="bg-light-surface-container-lowest border-light-outline-variant/70 relative flex flex-col gap-4 rounded-md border p-5 pt-6"
        >
          <span
            class={cn(
              'pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 h-5 bg-light-on-primary-container/45 border border-light-on-surface/10 rounded-xs backdrop-blur-[1px]',
              tapeTilts[categoryIndex % tapeTilts.length],
            )}
            aria-hidden="true"
          ></span>
          <div
            class="border-light-outline-variant/70 border-b border-dashed pb-2.5"
          >
            <h3 class="font-headline text-title-md text-light-primary">
              {category.title}
            </h3>
          </div>
          <ul class="font-body text-body-md grid grid-cols-2 gap-2.5">
            {#each category.skills as skill, skillIndex (skill.id)}
              {@const isPreferred = skill.proficiency === 'preferred'}
              <li
                title={isPreferred ? 'Preferred' : 'Capable'}
                class={cn(
                  'inline-flex items-center gap-2.5 px-3 py-2 rounded-sm transition-transform duration-150 ease-state-change hover:-translate-y-0.5',
                  isPreferred
                    ? cn(
                        'bg-light-on-primary-container/30 border border-light-on-surface/20 shadow-[2px_2px_0px_0px_rgba(115,92,0,0.16)]',
                        skillIndex % 2 === 0
                          ? 'hover:-rotate-1'
                          : 'hover:rotate-1',
                      )
                    : 'border border-dashed border-light-outline-variant bg-light-surface-container/35',
                )}
              >
                <img
                  src={`https://cdn.simpleicons.org/${skill.iconSlug}/${isPreferred ? '574500' : '63605A'}`}
                  alt=""
                  width="16"
                  height="16"
                  class={cn(
                    'size-4 shrink-0',
                    isPreferred ? 'skill-icon-preferred' : 'skill-icon-capable',
                  )}
                />
                <span
                  class={cn(
                    isPreferred
                      ? 'text-light-on-surface font-medium'
                      : 'text-light-on-surface-variant',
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
        </div>
      {/each}
    </div>
  </div>
</section>
