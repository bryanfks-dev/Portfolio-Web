<script lang="ts">
  import {
    ArrowLeft02Icon,
    ArrowRight02Icon,
    SourceCodeIcon,
  } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';

  import ReadingProgress from '#lib/components/layout/reading-progress.svelte';
  import { Badge } from '#lib/components/ui/badge';
  import { Button } from '#lib/components/ui/button';
  import { TapeAccent } from '#lib/components/ui/tape-accent';
  import { UnderlinedText } from '#lib/components/ui/underlined-text';
  import type { ProjectItem } from '#lib/data/projects';

  import BenchmarksCard from './benchmarks-card.svelte';
  import MetadataCard from './metadata-card.svelte';
  import ToolsStackCard from './tools-stack-card.svelte';

  interface Props {
    project: ProjectItem;
  }

  let { project }: Props = $props();

  const pinVariants = ['left', 'center', 'right', 'center'] as const;

  const metadataItems = $derived([
    { label: 'Role', value: project.role, accentValue: false, tabular: false },
    { label: 'Year', value: project.year, accentValue: true, tabular: true },
    { label: 'Stack', value: project.stack, accentValue: true, tabular: false },
    {
      label: 'License',
      value: project.license,
      accentValue: false,
      tabular: false,
    },
  ] as const);
</script>

<ReadingProgress />

<!-- Project Header -->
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
            class="shrink-0 transition-transform duration-150 ease-state-change group-hover:-translate-x-0.5"
          />
          <span>Back to all projects</span>
        </a>
      </div>

      <div
        class="gap-gutter-lg flex flex-col justify-between lg:flex-row lg:items-end"
      >
        <div class="flex max-w-2xl flex-col gap-3.5">
          <div class="flex flex-wrap items-center gap-3">
            <Badge>&gt;_ Case Study</Badge>
            <Badge variant="dashed" tilt="none">
              Architecture &amp; Benchmarks
            </Badge>
          </div>
          <h1
            class="font-display text-display-lg-mobile lg:text-display-lg text-on-surface"
          >
            <UnderlinedText size="lg">{project.title}</UnderlinedText>
          </h1>
          <p
            class="font-body text-body-lg text-on-surface-variant text-pretty"
          >
            {project.summary}
          </p>
        </div>

        <div class="md:gap-gutter-md flex shrink-0 flex-wrap items-center gap-3">
          <Button
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            class="ease-state-change -rotate-1 transition-all duration-150 hover:rotate-0"
          >
            <HugeiconsIcon
              icon={SourceCodeIcon}
              size={16}
              class="shrink-0"
            />
            <span>View repository</span>
          </Button>

          <Button
            href="/about#contact"
            variant="secondary"
            class="ease-state-change rotate-1 transition-all duration-150 hover:rotate-0"
          >
            <span>Discuss this project</span>
          </Button>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- Hero Preview Image -->
<section
  class="px-gutter-lg lg:px-page-margin max-w-page mx-auto w-full pt-8 pb-6 md:pt-12 md:pb-10"
>
  <div
    class="group ease-surface-enter relative transition-transform duration-240 hover:rotate-0 md:rotate-[-0.4deg]"
  >
    <TapeAccent
      class="-top-2.5 left-10 z-10 h-5 w-20 -rotate-6 backdrop-blur-[1px]"
    />
    <TapeAccent
      class="-top-2.5 right-10 z-10 h-5 w-20 rotate-6 backdrop-blur-[1px]"
    />
    <enhanced:img
      src={project.image}
      alt={project.imageAlt}
      class="border-on-surface/15 h-52 w-full rounded-md border-2 object-cover shadow-[6px_6px_0px_0px_rgba(var(--shadow-tint),0.16)] md:h-72 lg:h-80"
    />
  </div>
</section>

<!-- Metadata Strip -->
<section
  class="px-gutter-lg lg:px-page-margin max-w-page mx-auto w-full pb-8 md:pb-10 lg:pb-12"
>
  <div class="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
    {#each metadataItems as item, index (item.label)}
      <MetadataCard
        label={item.label}
        value={item.value}
        accentValue={item.accentValue}
        tabular={item.tabular}
        tilt={index % 2 === 0 ? 'left' : 'right'}
        pinVariant={pinVariants[index % pinVariants.length]}
      />
    {/each}
  </div>
</section>

<!-- Case Study Body -->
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
      </div>

      <div class="flex flex-col gap-3">
        <h2 class="font-headline text-headline-md text-on-surface">
          Impact &amp; Outcomes
        </h2>
        <ul
          class="border-primary/45 font-body text-body-lg text-on-surface-variant flex flex-col gap-3 border-l-2 pl-4 leading-relaxed"
        >
          {#each project.impacts as impact (impact.highlight)}
            <li>
              <strong class="text-on-surface font-semibold">
                {impact.highlight}
              </strong>
              {impact.detail}
            </li>
          {/each}
        </ul>
      </div>

      <BenchmarksCard metrics={project.metrics} />
    </div>

    <!-- Sidebar: Technologies Used -->
    <ToolsStackCard tools={project.tools} class="lg:col-span-4" />
  </div>
</section>

<!-- Previous / Next Project Navigation -->
<section class="px-gutter-lg lg:px-page-margin max-w-page mx-auto w-full pb-16">
  <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
    <a
      href="/projects/{project.prevSlug}"
      class="group bg-surface-container-lowest hover:bg-surface-container border-on-surface/15 ease-state-change flex min-w-0 cursor-pointer items-center justify-between gap-4 rounded-md border-2 p-6 shadow-[4px_4px_0px_0px_rgba(var(--shadow-tint),0.14)] transition-all duration-150 hover:-translate-y-1 hover:rotate-0 md:-rotate-1"
    >
      <HugeiconsIcon
        icon={ArrowLeft02Icon}
        size={20}
        class="text-secondary shrink-0 transition-transform duration-150 ease-state-change group-hover:-translate-x-1"
      />
      <div class="flex min-w-0 flex-col gap-1 text-right">
        <span class="text-mono-sm text-outline font-mono">
          Previous project
        </span>
        <span class="font-headline text-title-lg text-on-surface">
          {project.prevTitle}
        </span>
      </div>
    </a>

    <a
      href="/projects/{project.nextSlug}"
      class="group bg-surface-container-lowest hover:bg-surface-container border-on-surface/15 ease-state-change flex min-w-0 cursor-pointer items-center justify-between gap-4 rounded-md border-2 p-6 shadow-[4px_4px_0px_0px_rgba(var(--shadow-tint),0.14)] transition-all duration-150 hover:-translate-y-1 hover:rotate-0 md:rotate-1"
    >
      <div class="flex min-w-0 flex-col gap-1">
        <span class="text-mono-sm text-outline font-mono">
          Next project
        </span>
        <span class="font-headline text-title-lg text-on-surface">
          {project.nextTitle}
        </span>
      </div>
      <HugeiconsIcon
        icon={ArrowRight02Icon}
        size={20}
        class="text-primary shrink-0 transition-transform duration-150 ease-state-change group-hover:translate-x-1"
      />
    </a>
  </div>
</section>
