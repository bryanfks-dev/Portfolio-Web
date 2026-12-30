<script lang="ts">
  import { ArrowLeft02Icon, SourceCodeIcon } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';

  import { Button } from '#lib/components/ui/button';
  import { HighlightedText } from '#lib/components/ui/highlighted-text';
  import { PROJECT_DETAIL_CONTENT } from '#lib/data/projects';
  import type { ProjectItem } from '#lib/types/projects';

  import ProjectRepositoriesPopover from './project-repositories-popover.svelte';

  interface Props {
    project: ProjectItem;
  }

  let { project }: Props = $props();
</script>

<section class="border-outline-variant/40 border-b">
  <div
    class="px-gutter-lg lg:px-page-margin lg:pt-section max-w-page mx-auto pt-10 pb-8 md:pt-12 md:pb-10 lg:pb-12"
  >
    <div class="gap-gutter-lg flex flex-col">
      <div>
        <a
          href="/projects"
          class="group font-label text-label-lg text-on-surface-variant decoration-outline-variant hover:text-primary hover:decoration-primary ease-state-change inline-flex items-center gap-2 underline decoration-dashed underline-offset-4 transition-all duration-150 hover:-rotate-1"
        >
          <HugeiconsIcon
            icon={ArrowLeft02Icon}
            size={16}
            class="ease-state-change shrink-0 transition-transform duration-150 group-hover:-translate-x-0.5"
          />
          <span>{PROJECT_DETAIL_CONTENT.backLabel}</span>
        </a>
      </div>

      <div
        class="gap-gutter-lg flex flex-col justify-between lg:flex-row lg:items-end"
      >
        <div class="flex max-w-2xl flex-col gap-3.5">
          <HighlightedText
            variant="marker"
            class="text-mono-sm text-primary self-start font-mono tracking-wider tabular-nums"
          >
            {PROJECT_DETAIL_CONTENT.eyebrow}
          </HighlightedText>
          <h1
            class="font-display text-display-lg-mobile lg:text-display-lg text-on-surface"
          >
            <HighlightedText size="lg">{project.title}</HighlightedText>
          </h1>
          <p class="font-body text-body-lg text-on-surface-variant text-pretty">
            {project.summary}
          </p>
        </div>

        <div
          class="md:gap-gutter-md flex shrink-0 flex-wrap items-center gap-3"
        >
          {#if project.repos.length === 1}
            <Button
              href={project.repos[0].url}
              target="_blank"
              rel="noopener noreferrer"
              class="ease-state-change -rotate-1 transition-all duration-150 hover:rotate-0"
            >
              <HugeiconsIcon icon={SourceCodeIcon} size={16} class="shrink-0" />
              <span>{PROJECT_DETAIL_CONTENT.repoCtaLabel}</span>
            </Button>
          {:else if project.repos.length > 1}
            <ProjectRepositoriesPopover
              label={PROJECT_DETAIL_CONTENT.repoCtaLabel}
              repos={project.repos}
            />
          {/if}

          <Button
            href={`/about?project=${encodeURIComponent(project.slug)}#contact`}
            variant="secondary"
            class="ease-state-change rotate-1 transition-all duration-150 hover:rotate-0"
          >
            <span>{PROJECT_DETAIL_CONTENT.discussCtaLabel}</span>
          </Button>
        </div>
      </div>
    </div>
  </div>
</section>
