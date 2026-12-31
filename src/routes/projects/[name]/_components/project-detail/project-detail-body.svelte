<script lang="ts">
  import type { ProjectItem } from '#lib/types/projects';

  import BenchmarksCard from './benchmarks-card.svelte';
  import ImpactOutcomesCard from './impact-outcomes-card.svelte';
  import ImportantNotesCard from './important-notes-card.svelte';

  interface Props {
    project: ProjectItem;
  }

  let { project }: Props = $props();
</script>

<section class="px-gutter-lg lg:px-page-margin max-w-page mx-auto w-full pb-16">
  <div class="gap-gutter-xl grid grid-cols-1 items-start lg:grid-cols-12">
    <div class="flex flex-col gap-10 lg:col-span-8">
      <div class="flex flex-col gap-3">
        <h2 class="font-headline text-headline-md text-on-surface">
          Overview &amp; Problem
        </h2>
        <p
          class="font-body text-body-lg text-on-surface-variant leading-relaxed"
        >
          {project.overview}
        </p>
      </div>

      <div class="flex flex-col gap-3">
        <h2 class="font-headline text-headline-md text-on-surface">
          Architecture &amp; Key Decisions
        </h2>
        <p
          class="font-body text-body-lg text-on-surface-variant leading-relaxed"
        >
          {project.architecture}
        </p>
        {#if project.keyDecisions?.length === 1}
          <p
            class="font-body text-body-lg text-on-surface-variant leading-relaxed"
          >
            <strong class="text-on-surface font-semibold"
              >{project.keyDecisions[0].title}:</strong
            >
            {' '}{project.keyDecisions[0].detail}
          </p>
        {:else if project.keyDecisions?.length}
          <ul
            class="font-body text-body-lg text-on-surface-variant flex list-disc flex-col gap-2.5 pl-5 leading-relaxed"
          >
            {#each project.keyDecisions as decision (decision.title)}
              <li>
                <strong class="text-on-surface font-semibold"
                  >{decision.title}:</strong
                >
                {' '}{decision.detail}
              </li>
            {/each}
          </ul>
        {/if}
      </div>

      <BenchmarksCard metrics={project.metrics} />
    </div>

    <div class="flex flex-col gap-8 lg:col-span-4">
      <ImpactOutcomesCard impacts={project.impacts} />
      {#if project.notes?.length}
        <ImportantNotesCard notes={project.notes} />
      {/if}
    </div>
  </div>
</section>
