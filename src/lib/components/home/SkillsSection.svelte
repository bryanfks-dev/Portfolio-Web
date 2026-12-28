<script lang="ts">
  import type { SkillCategory } from "#lib/data/home";
  import { cn } from "#lib/utils";

  interface Props {
    categories: readonly SkillCategory[];
  }

  let { categories }: Props = $props();
</script>

<section id="skills" class="border-t border-light-outline-variant/40">
  <div class="max-w-300 mx-auto px-5 md:px-gutter-xl py-10 md:py-12 lg:py-16">
    <div
      class="flex flex-col md:flex-row md:items-end justify-between gap-3 md:gap-gutter-md mb-6 md:mb-8 lg:mb-10"
    >
      <div>
        <h2 class="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
          Skills &amp; Stack
        </h2>
        <p class="font-body text-body-md text-light-on-surface-variant mt-1">
          Languages, storage engines, and infrastructure tools I work with daily.
        </p>
      </div>

      <div class="flex items-center gap-5 shrink-0" aria-label="Skill proficiency legend">
        <div class="flex items-center gap-2">
          <span
            class="size-2 rounded-full bg-light-primary inline-block"
            aria-hidden="true"
          ></span>
          <span class="font-label text-label-lg text-light-on-surface">Preferred</span>
        </div>
        <div class="flex items-center gap-2">
          <span
            class="size-2 rounded-full bg-light-outline inline-block"
            aria-hidden="true"
          ></span>
          <span class="font-label text-label-lg text-light-on-surface-variant">Capable</span>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
      {#each categories as category (category.id)}
        <div class="flex flex-col gap-2.5 md:gap-3">
          <h3 class="font-headline text-title-md text-light-primary">{category.title}</h3>
          <ul class="grid grid-cols-2 md:flex md:flex-col gap-2 md:gap-1.5 font-body text-body-md">
            {#each category.skills as skill (skill.id)}
              {@const isPreferred = skill.proficiency === "preferred"}
              <li
                title={isPreferred ? "Preferred" : "Capable"}
                class={cn(
                  "skill-item flex items-center gap-2 md:gap-2.5 px-2.5 py-2 md:py-1.5 rounded-sm",
                  isPreferred && "bg-light-surface-container-lowest",
                )}
              >
                <img
                  src={`https://cdn.simpleicons.org/${skill.iconSlug}/${isPreferred ? "574500" : "63605A"}`}
                  alt=""
                  width="16"
                  height="16"
                  class={cn(
                    "size-4 shrink-0",
                    isPreferred ? "skill-icon-preferred" : "skill-icon-capable",
                  )}
                />
                <span
                  class={cn(
                    isPreferred
                      ? "text-light-on-surface font-medium"
                      : "text-light-on-surface-variant",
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
