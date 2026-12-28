<script lang="ts">
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { Cancel01Icon } from '@hugeicons/core-free-icons';
	import { Button } from '#lib/components/ui/button';
	import { Card } from '#lib/components/ui/card';
	import ReadingProgress from '#lib/components/layout/ReadingProgress.svelte';
	import ProjectCard from '#lib/components/home/ProjectCard.svelte';
	import {
		ALL_PROJECTS,
		PROJECT_FILTERS,
		type ProjectCategoryId,
		type ProjectItem
	} from '#lib/data/home';
	import { cn } from '#lib/utils';

	let activeFilter = $state<ProjectCategoryId>('all');
	let selectedProject = $state<ProjectItem | null>(null);
	let drawerRef = $state<HTMLElement | null>(null);

	const filteredProjects = $derived.by(() => {
		if (activeFilter === 'all') return ALL_PROJECTS;
		return ALL_PROJECTS.filter((project) => project.filterCategory === activeFilter);
	});

	function getCategoryCount(categoryId: ProjectCategoryId): number {
		if (categoryId === 'all') return ALL_PROJECTS.length;
		return ALL_PROJECTS.filter((project) => project.filterCategory === categoryId).length;
	}

	function selectFilter(categoryId: ProjectCategoryId): void {
		activeFilter = categoryId;
	}

	function openProjectNotes(project: ProjectItem): void {
		selectedProject = project;
		queueMicrotask(() => {
			drawerRef?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
		});
	}

	function closeProjectNotes(): void {
		selectedProject = null;
	}
</script>

<ReadingProgress />

<!-- Page Header -->
<section class="border-b border-light-outline-variant/40">
	<div
		class="max-w-300 mx-auto px-5 md:px-gutter-xl pt-10 pb-10 md:pt-12 md:pb-12 lg:pt-section lg:pb-12"
	>
		<div class="flex flex-col gap-3 max-w-2xl">
			<h1 class="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface">
				All Projects
			</h1>
			<p class="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty">
				Backend services, developer tools, and open-source libraries built in Go, Rust, and SQL.
			</p>
		</div>
	</div>
</section>

<!-- Projects Grid -->
<section class="max-w-300 mx-auto px-5 md:px-gutter-xl py-10 md:py-12 lg:py-16">
	<!-- Segmented Category Filter -->
	<div
		class="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-card bg-light-surface-container-lowest mb-8"
		role="tablist"
		aria-label="Filter projects by category"
	>
		{#each PROJECT_FILTERS as filter (filter.id)}
			{@const isActive = activeFilter === filter.id}
			<button
				type="button"
				role="tab"
				aria-selected={isActive}
				onclick={() => selectFilter(filter.id)}
				class={cn(
					'px-3.5 py-2 rounded-sm font-label text-label-lg whitespace-nowrap inline-flex items-center gap-2 transition-colors duration-150 ease-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer',
					isActive
						? 'bg-light-surface-container-high text-light-on-surface'
						: 'bg-transparent text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container/60'
				)}
			>
				<span>{filter.label}</span>
				<span
					class={cn(
						'px-1.5 py-0.5 rounded-xs font-mono text-mono-sm tabular-nums',
						isActive
							? 'bg-light-secondary-container text-light-on-secondary-container'
							: 'bg-light-surface-container text-light-outline'
					)}
				>
					{getCategoryCount(filter.id)}
				</span>
			</button>
		{/each}
	</div>

	<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 lg:gap-6 items-stretch">
		{#each filteredProjects as project (project.id)}
			<ProjectCard {project} onSelectNotes={openProjectNotes} />
		{/each}
	</div>

	{#if selectedProject}
		<Card bind:ref={drawerRef} id="architecture-drawer" class="mt-6 p-6">
			<div class="flex items-start justify-between gap-4 mb-3">
				<div>
					<span class="font-mono text-mono-sm text-light-secondary">PROJECT NOTES</span>
					<h2 class="font-headline text-headline-md text-light-on-surface">
						{selectedProject.title}
					</h2>
				</div>
				<Button
					variant="ghost"
					size="icon"
					onclick={closeProjectNotes}
					aria-label="Close project notes"
					class="bg-light-surface-container hover:bg-light-surface-container-high hover:text-light-on-surface"
				>
					<HugeiconsIcon icon={Cancel01Icon} size={16} />
				</Button>
			</div>
			<p class="font-body text-body-md text-light-on-surface-variant max-w-prose mb-4">
				{selectedProject.notesBody}
			</p>
			<div class="font-mono text-mono-md text-light-on-surface bg-light-surface-container rounded-sm p-4">
				{selectedProject.notesMetrics}
			</div>
		</Card>
	{/if}
</section>
