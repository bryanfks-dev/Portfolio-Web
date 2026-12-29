<script lang="ts">
  import {
    ArrowLeft02Icon,
    ArrowRight02Icon,
    Maximize01Icon,
    SourceCodeIcon,
  } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';

  import ReadingProgress from '#lib/components/layout/reading-progress.svelte';
  import { Badge } from '#lib/components/ui/badge';
  import { Button } from '#lib/components/ui/button';
  import { Card } from '#lib/components/ui/card';
  import * as Dialog from '#lib/components/ui/dialog';
  import { TapeAccent } from '#lib/components/ui/tape-accent';
  import { UnderlinedText } from '#lib/components/ui/underlined-text';
  import type { ProjectItem } from '#lib/data/projects';

  interface Props {
    project: ProjectItem;
  }

  let { project }: Props = $props();
</script>

<ReadingProgress />

<!-- Project Header -->
<section class="border-light-outline-variant/40 border-b">
  <div
    class="md:px-gutter-xl lg:pt-section mx-auto max-w-300 px-5 pt-10 pb-12 md:pt-12"
  >
    <div class="gap-gutter-lg flex flex-col">
      <div>
        <a
          href="/projects"
          class="group font-label text-label-lg text-light-on-surface-variant decoration-light-outline-variant hover:text-light-primary hover:decoration-light-primary ease-state-change inline-flex items-center gap-2 underline decoration-dashed underline-offset-4 transition-all duration-150 hover:-rotate-1"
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
            <span
              class="border-light-outline-variant font-mono text-mono-sm text-light-on-surface-variant inline-flex items-center rounded-sm border border-dashed px-2.5 py-1"
            >
              Architecture &amp; Benchmarks
            </span>
          </div>
          <h1
            class="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface"
          >
            <UnderlinedText size="lg">{project.title}</UnderlinedText>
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
            class="-rotate-1 hover:rotate-0"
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
            class="rotate-1 hover:rotate-0"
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
  class="md:px-gutter-xl mx-auto w-full max-w-300 px-5 pt-8 pb-6 md:pt-12 md:pb-10"
>
  <Dialog.Root>
    <div
      class="group ease-surface-enter relative transition-transform duration-240 hover:rotate-0 md:rotate-[-0.4deg]"
    >
      <TapeAccent
        class="-top-2.5 left-10 z-10 h-5 w-20 -rotate-6 backdrop-blur-[1px]"
      />
      <TapeAccent
        class="-top-2.5 right-10 z-10 h-5 w-20 rotate-6 backdrop-blur-[1px]"
      />
      <Dialog.Trigger
        aria-label="Expand {project.title} preview image"
        class="border-light-on-surface/15 focus-visible:outline-light-primary relative block w-full cursor-pointer overflow-hidden rounded-md border-2 shadow-[6px_6px_0px_0px_rgba(115,92,0,0.16)] focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        <img
          src={project.image}
          alt={project.imageAlt}
          class="ease-surface-enter h-64 w-full object-cover transition-transform duration-240 group-hover:scale-[1.015] md:h-96 lg:h-120"
        />
        <span
          class="bg-light-surface-container-lowest/90 text-light-on-surface font-label text-label-sm ease-state-change pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1.5 opacity-90 shadow-sm backdrop-blur-sm transition-opacity duration-150 group-hover:opacity-100"
        >
          <HugeiconsIcon icon={Maximize01Icon} size={14} class="shrink-0" />
          <span>Expand</span>
        </span>
      </Dialog.Trigger>
    </div>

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
          <span class="text-mono-sm text-light-outline font-mono">
            {project.stack}
          </span>
        </div>
      </div>
    </Dialog.Content>
  </Dialog.Root>
</section>

<!-- Metadata Strip -->
<section class="md:px-gutter-xl mx-auto w-full max-w-300 px-5 pb-8 md:pb-10 lg:pb-12">
  <div class="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
    <Card
      class="border-light-on-surface/15 ease-state-change flex flex-col gap-1.5 rounded-md border-2 p-4 shadow-[4px_4px_0px_0px_rgba(115,92,0,0.12)] transition-all duration-150 hover:-translate-y-1 hover:rotate-0 md:-rotate-1"
    >
      <span
        class="font-mono text-mono-sm text-light-outline tracking-wider uppercase"
      >
        Role
      </span>
      <span class="font-headline text-title-md text-light-on-surface">
        {project.role}
      </span>
    </Card>
    <Card
      class="border-light-on-surface/15 ease-state-change flex flex-col gap-1.5 rounded-md border-2 p-4 shadow-[4px_4px_0px_0px_rgba(115,92,0,0.12)] transition-all duration-150 hover:-translate-y-1 hover:rotate-0 md:rotate-1"
    >
      <span
        class="font-mono text-mono-sm text-light-outline tracking-wider uppercase"
      >
        Year
      </span>
      <span
        class="font-headline text-title-md text-light-primary tabular-nums"
      >
        {project.year}
      </span>
    </Card>
    <Card
      class="border-light-on-surface/15 ease-state-change flex flex-col gap-1.5 rounded-md border-2 p-4 shadow-[4px_4px_0px_0px_rgba(115,92,0,0.12)] transition-all duration-150 hover:-translate-y-1 hover:rotate-0 md:-rotate-1"
    >
      <span
        class="font-mono text-mono-sm text-light-outline tracking-wider uppercase"
      >
        Stack
      </span>
      <span class="font-headline text-title-md text-light-primary">
        {project.stack}
      </span>
    </Card>
    <Card
      class="border-light-on-surface/15 ease-state-change flex flex-col gap-1.5 rounded-md border-2 p-4 shadow-[4px_4px_0px_0px_rgba(115,92,0,0.12)] transition-all duration-150 hover:-translate-y-1 hover:rotate-0 md:rotate-1"
    >
      <span
        class="font-mono text-mono-sm text-light-outline tracking-wider uppercase"
      >
        License
      </span>
      <span class="font-headline text-title-md text-light-on-surface">
        {project.license}
      </span>
    </Card>
  </div>
</section>

<!-- Case Study Body -->
<section class="md:px-gutter-xl mx-auto w-full max-w-300 px-5 pb-16">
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

      <Card
        class="border-light-primary/45 ease-state-change relative flex flex-col gap-2.5 rounded-md border-2 border-dashed p-6 pt-7 shadow-[4px_4px_0px_0px_rgba(115,92,0,0.12)] transition-transform duration-150 hover:rotate-0 md:rotate-[-0.5deg]"
      >
        <TapeAccent
          class="bg-light-on-primary-container/45 -top-2.5 left-8 h-4 w-16 -rotate-2"
        />
        <span
          class="bg-light-primary/10 font-mono text-mono-sm text-light-primary inline-flex w-fit items-center gap-1.5 rounded-xs px-2 py-0.5"
        >
          &gt;_ KEY INVARIANTS &amp; BENCHMARKS
        </span>
        <p class="text-mono-md text-light-on-surface font-mono">
          {project.metrics}
        </p>
      </Card>
    </div>

    <!-- Sidebar: Technologies Used -->
    <Card
      as="aside"
      class="border-light-on-surface/15 ease-surface-enter relative flex flex-col gap-4 rounded-md border-2 p-6 pt-7 shadow-[5px_5px_0px_0px_rgba(115,92,0,0.14)] transition-transform duration-240 hover:rotate-0 lg:col-span-4 lg:rotate-1"
    >
      <TapeAccent
        class="bg-light-on-primary-container/45 -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 -rotate-2"
      />
      <h2 class="font-headline text-title-lg text-light-on-surface">
        Tools &amp; <UnderlinedText>Stack</UnderlinedText>
      </h2>
      <ul
        class="font-body text-body-md text-light-on-surface flex flex-col gap-2.5"
      >
        {#each project.tools as tool (tool.label)}
          <li
            class="bg-light-on-primary-container/25 border-light-on-surface/15 inline-flex items-center gap-2.5 rounded-sm border px-3 py-2"
          >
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
<section class="md:px-gutter-xl mx-auto w-full max-w-300 px-5 pb-16">
  <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
    <a
      href="/projects/{project.prevSlug}"
      class="group bg-light-surface-container-lowest hover:bg-light-surface-container border-light-on-surface/15 ease-state-change flex min-w-0 cursor-pointer items-center justify-between gap-4 rounded-md border-2 p-6 shadow-[4px_4px_0px_0px_rgba(115,92,0,0.14)] transition-all duration-150 hover:-translate-y-1 hover:rotate-0 md:-rotate-1"
    >
      <HugeiconsIcon
        icon={ArrowLeft02Icon}
        size={20}
        class="text-light-secondary shrink-0 transition-transform duration-150 ease-state-change group-hover:-translate-x-1"
      />
      <div class="flex min-w-0 flex-col gap-1 text-right">
        <span class="text-mono-sm text-light-outline font-mono">
          Previous project
        </span>
        <span
          class="font-headline text-title-lg text-light-on-surface truncate md:whitespace-normal"
        >
          {project.prevTitle}
        </span>
      </div>
    </a>

    <a
      href="/projects/{project.nextSlug}"
      class="group bg-light-surface-container-lowest hover:bg-light-surface-container border-light-on-surface/15 ease-state-change flex min-w-0 cursor-pointer items-center justify-between gap-4 rounded-md border-2 p-6 shadow-[4px_4px_0px_0px_rgba(115,92,0,0.14)] transition-all duration-150 hover:-translate-y-1 hover:rotate-0 md:rotate-1"
    >
      <div class="flex min-w-0 flex-col gap-1">
        <span class="text-mono-sm text-light-outline font-mono">
          Next project
        </span>
        <span
          class="font-headline text-title-lg text-light-on-surface truncate md:whitespace-normal"
        >
          {project.nextTitle}
        </span>
      </div>
      <HugeiconsIcon
        icon={ArrowRight02Icon}
        size={20}
        class="text-light-primary shrink-0 transition-transform duration-150 ease-state-change group-hover:translate-x-1"
      />
    </a>
  </div>
</section>
