<script lang="ts">
	import { Card } from '#lib/components/ui/card';
	import type { AboutFactItem, AboutStackItem } from '#lib/data/home';
	import { cn } from '#lib/utils';

	interface Props {
		portrait: string;
		portraitAlt: string;
		title: string;
		lead: string;
		philosophy: string;
		facts: readonly AboutFactItem[];
		coreStack: readonly AboutStackItem[];
	}

	let { portrait, portraitAlt, title, lead, philosophy, facts, coreStack }: Props = $props();
</script>

<section class="border-b border-light-outline-variant/40">
	<div class="max-w-300 mx-auto px-5 md:px-gutter-xl pt-10 pb-10 md:pt-12 md:pb-12 lg:pt-section lg:pb-12">
		<div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
			<!-- Left Column: Portrait + Quick Facts -->
			<div class="lg:col-span-4 flex flex-col gap-gutter-lg">
				<img
					src={portrait}
					alt={portraitAlt}
					class="w-full h-80 object-cover rounded-card"
				/>

				<Card class="p-5 gap-3">
					{#each facts as fact (fact.id)}
						<div class="flex items-center justify-between gap-2">
							<span class="font-label text-label-sm text-light-outline">{fact.label}</span>
							<span
								class={cn(
									'font-mono text-mono-sm',
									fact.highlight ? 'text-light-primary' : 'text-light-on-surface',
									fact.tabular && 'tabular-nums'
								)}
							>
								{fact.value}
							</span>
						</div>
					{/each}
				</Card>
			</div>

			<!-- Right Column: Bio + Core Stack -->
			<div class="lg:col-span-8 flex flex-col gap-gutter-lg">
				<h1 class="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
					{title}
				</h1>

				<div class="flex flex-col gap-4 max-w-prose">
					<p class="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty">
						{lead}
					</p>
					<p class="font-body text-body-md text-light-on-surface-variant text-pretty">
						{philosophy}
					</p>
				</div>

				<!-- Core Technical Stack -->
				<div class="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-6">
					{#each coreStack as group (group.id)}
						<div class="flex flex-col gap-2">
							<h2 class="font-headline text-title-md text-light-primary">{group.title}</h2>
							<p class="font-mono text-mono-md text-light-on-surface-variant">{group.items}</p>
						</div>
					{/each}
				</div>
			</div>
		</div>
	</div>
</section>
