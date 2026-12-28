<script lang="ts">
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { ArrowLeft02Icon } from '@hugeicons/core-free-icons';
	import { Button } from '#lib/components/ui/button';
</script>

<section class="flex-1 flex items-center">
	<div class="max-w-300 w-full mx-auto px-5 md:px-gutter-xl py-16 md:py-20">
		<p class="font-mono text-mono-sm text-light-on-surface-variant mb-4 tabular-nums">
			HTTP 404
			<span class="text-light-outline mx-1.5">/</span>
			Not Found
		</p>

		<h1
			class="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface max-w-3xl text-balance mb-6"
		>
			<span class="text-light-primary">404</span> — That page isn't here.
		</h1>

		<p class="font-body text-body-md md:text-body-lg text-light-on-surface-variant max-w-prose text-pretty mb-8">
			The URL you opened may have moved or doesn't exist on this host.
		</p>

		<div class="flex flex-wrap items-center gap-4">
			<Button href="/">
				<HugeiconsIcon icon={ArrowLeft02Icon} size={16} className="shrink-0" />
				<span>Back to work</span>
			</Button>

			<Button href="/projects" variant="secondary">
				<span>View all projects</span>
			</Button>
		</div>
	</div>
</section>
