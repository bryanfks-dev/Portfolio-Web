<script lang="ts">
  import {
    ArrowLeft02Icon,
    ArrowRight02Icon,
    Maximize01Icon,
    SourceCodeIcon,
  } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';

  import ReadingProgress from '#lib/components/layout/ReadingProgress.svelte';
  import { Button } from '#lib/components/ui/button';
  import { Card } from '#lib/components/ui/card';
  import * as Dialog from '#lib/components/ui/dialog';
  import type { ProjectItem } from '#lib/data/projects';

  interface Props {
    project: ProjectItem;
  }

  let { project }: Props = $props();

  const handleMouseMove = (event: MouseEvent): void => {
    const target = event.currentTarget;
    if (!(target instanceof HTMLElement)) return;
    const rect = target.getBoundingClientRect();
    target.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    target.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };
</script>

<ReadingProgress />

<!-- Project Header -->
<section class="border-light-outline-variant/40 border-b">
  <div
    class="md:px-gutter-xl lg:pt-section mx-auto max-w-300 px-5 pt-10 pb-10 md:pt-12 md:pb-12 lg:pb-12"
  >
    <div class="gap-gutter-lg flex flex-col">
      <div>
        <a
          href="/projects"
          class="font-label text-label-lg text-light-on-surface-variant hover:text-light-secondary ease-state-change inline-flex items-center gap-2 transition-colors duration-150"
        >
          <HugeiconsIcon
            icon={ArrowLeft02Icon}
            size={16}
            className="shrink-0"
          />
          <span>Back to all projects</span>
        </a>
      </div>

      <div
        class="gap-gutter-lg flex flex-col justify-between lg:flex-row lg:items-end"
      >
        <div class="flex max-w-2xl flex-col gap-3">
          <h1
            class="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface"
          >
            {project.title}
          </h1>
          <p
            class="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty"
          >
            {project.summary}
          </p>
        </div>

        <div class="gap-gutter-md flex shrink-0 flex-wrap items-center">
          <Button
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <HugeiconsIcon
              icon={SourceCodeIcon}
              size={16}
              className="shrink-0"
            />
            <span>View repository</span>
          </Button>

          <Button href="/about#contact" variant="secondary">
            <span>Discuss this project</span>
          </Button>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- Hero Preview Image -->
<section
  class="md:px-gutter-xl mx-auto w-full max-w-300 px-5 pt-8 pb-8 md:pt-12 md:pb-10"
>
  <Dialog.Root>
    <Dialog.Trigger
      aria-label="Expand {project.title} preview image"
      class="group rounded-card focus-visible:outline-light-primary relative block w-full cursor-pointer overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <img
        src={project.image}
        alt={project.imageAlt}
        class="ease-surface-enter h-64 w-full object-cover transition-transform duration-240 group-hover:scale-[1.015] md:h-96 lg:h-120"
      />
      <span
        class="bg-light-surface-container-lowest/90 text-light-on-surface font-label text-label-sm ease-state-change pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1.5 opacity-90 shadow-sm backdrop-blur-sm transition-opacity duration-150 group-hover:opacity-100"
      >
        <HugeiconsIcon icon={Maximize01Icon} size={14} className="shrink-0" />
        <span>Expand</span>
      </span>
    </Dialog.Trigger>

    <Dialog.Content class="max-w-[calc(100%-2rem)] p-3 sm:max-w-5xl md:p-4">
      <Dialog.Title class="sr-only">{project.title} preview</Dialog.Title>
      <div class="flex flex-col gap-3">
        <img
          src={project.image}
          alt={project.imageAlt}
          class="max-h-[82vh] w-full rounded-sm object-contain"
        />
        <div class="flex items-center justify-between gap-4 px-1">
          <span class="font-headline text-title-md text-light-on-surface">
            {project.title}
          </span>
          <span class="font-mono text-mono-sm text-light-outline">
            {project.stack}
          </span>
        </div>
      </div>
    </Dialog.Content>
  </Dialog.Root>
</section>

<!-- Metadata Strip -->
<section class="md:px-gutter-xl mx-auto w-full max-w-300 px-5 pb-10 md:pb-12">
  <div class="grid grid-cols-2 gap-4 lg:grid-cols-4">
    <Card onmousemove={handleMouseMove} class="hover-spotlight gap-1 p-4">
      <span class="font-label text-label-sm text-light-outline">Role</span>
      <span class="font-headline text-title-md text-light-on-surface">
        {project.role}
      </span>
    </Card>
    <Card onmousemove={handleMouseMove} class="hover-spotlight gap-1 p-4">
      <span class="font-label text-label-sm text-light-outline">Year</span>
      <span class="font-headline text-title-md text-light-primary tabular-nums">
        {project.year}
      </span>
    </Card>
    <Card onmousemove={handleMouseMove} class="hover-spotlight gap-1 p-4">
      <span class="font-label text-label-sm text-light-outline">Stack</span>
      <span class="font-headline text-title-md text-light-primary">
        {project.stack}
      </span>
    </Card>
    <Card onmousemove={handleMouseMove} class="hover-spotlight gap-1 p-4">
      <span class="font-label text-label-sm text-light-outline">License</span>
      <span class="font-headline text-title-md text-light-on-surface">
        {project.license}
      </span>
    </Card>
  </div>
</section>

<!-- Case Study Body -->
<section class="md:px-gutter-xl mx-auto w-full max-w-300 px-5 pb-12 md:pb-16">
  <div class="gap-gutter-xl grid grid-cols-1 items-start lg:grid-cols-12">
    <div class="flex flex-col gap-10 lg:col-span-8">
      <div class="flex flex-col gap-3">
        <h2 class="font-headline text-headline-md text-light-on-surface">
          Overview &amp; Problem
        </h2>
        <p
          class="font-body text-body-md md:text-body-lg text-light-on-surface-variant leading-relaxed"
        >
          {project.overview}
        </p>
      </div>

      <div class="flex flex-col gap-3">
        <h2 class="font-headline text-headline-md text-light-on-surface">
          Architecture &amp; Key Decisions
        </h2>
        <p
          class="font-body text-body-md md:text-body-lg text-light-on-surface-variant leading-relaxed"
        >
          {project.architecture}
        </p>
      </div>

      <Card onmousemove={handleMouseMove} class="hover-spotlight gap-2 p-6">
        <span class="text-mono-sm text-light-secondary font-mono">
          KEY INVARIANTS &amp; BENCHMARKS
        </span>
        <p class="text-mono-md text-light-on-surface font-mono">
          {project.metrics}
        </p>
      </Card>
    </div>

    <!-- Sidebar: Technologies Used -->
    <Card
      as="aside"
      onmousemove={handleMouseMove}
      class="hover-spotlight gap-4 p-6 lg:col-span-4"
    >
      <h2 class="font-headline text-title-lg text-light-on-surface">
        Tools &amp; Stack
      </h2>
      <ul
        class="font-body text-body-md text-light-on-surface flex flex-col gap-3"
      >
        {#each project.tools as tool (tool.label)}
          <li class="flex items-center gap-2.5">
            <img
              src={`https://cdn.simpleicons.org/${tool.iconSlug}/574500`}
              alt=""
              width="16"
              height="16"
              class="size-4 shrink-0"
            />
            <span>{tool.label}</span>
          </li>
        {/each}
      </ul>
    </Card>
  </div>
</section>

<!-- Previous / Next Project Navigation -->
<section class="md:px-gutter-xl mx-auto w-full max-w-300 px-5 pb-12 md:pb-16">
  <div class="grid grid-cols-2 gap-3 md:gap-6">
    <a
      href="/projects/{project.prevSlug}"
      onmousemove={handleMouseMove}
      class="hover-spotlight bg-light-surface-container-lowest hover:bg-light-surface-container rounded-card ease-state-change flex min-w-0 cursor-pointer items-center justify-between gap-2 p-3.5 transition-colors duration-150 md:gap-4 md:p-6"
    >
      <HugeiconsIcon
        icon={ArrowLeft02Icon}
        size={20}
        className="text-light-secondary shrink-0"
      />
      <div class="flex min-w-0 flex-col gap-1 text-right">
        <span class="text-mono-sm text-light-outline font-mono">
          Previous project
        </span>
        <span class="font-headline text-label-lg md:text-title-lg text-light-on-surface truncate md:whitespace-normal">
          {project.prevTitle}
        </span>
      </div>
    </a>

    <a
      href="/projects/{project.nextSlug}"
      onmousemove={handleMouseMove}
      class="hover-spotlight bg-light-surface-container-lowest hover:bg-light-surface-container rounded-card ease-state-change flex min-w-0 cursor-pointer items-center justify-between gap-2 p-3.5 transition-colors duration-150 md:gap-4 md:p-6"
    >
      <div class="flex min-w-0 flex-col gap-1">
        <span class="text-mono-sm text-light-outline font-mono">
          Next project
        </span>
        <span class="font-headline text-label-lg md:text-title-lg text-light-on-surface truncate md:whitespace-normal">
          {project.nextTitle}
        </span>
      </div>
      <HugeiconsIcon
        icon={ArrowRight02Icon}
        size={20}
        className="text-light-primary shrink-0"
      />
    </a>
  </div>
</section>
