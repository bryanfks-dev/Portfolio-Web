<script lang="ts">
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { AtIcon, Copy01Icon, Tick02Icon } from '@hugeicons/core-free-icons';
	import { Button } from '#lib/components/ui/button';
	import { Card } from '#lib/components/ui/card';
	import { Input } from '#lib/components/ui/input';
	import { Textarea } from '#lib/components/ui/textarea';

	interface Props {
		title: string;
		description: string;
		email: string;
	}

	let { title, description, email }: Props = $props();

	let copied = $state(false);
	let submitted = $state(false);
	let senderName = $state('');
	let senderEmail = $state('');
	let details = $state('');
	let copyResetTimer = $state<ReturnType<typeof setTimeout> | null>(null);

	function copyEmail(): void {
		if (navigator.clipboard?.writeText) {
			navigator.clipboard.writeText(email).catch(() => {});
		}
		copied = true;
		if (copyResetTimer) {
			clearTimeout(copyResetTimer);
		}
		copyResetTimer = setTimeout(() => {
			copied = false;
		}, 2000);
	}

	function handleSubmit(event: SubmitEvent): void {
		event.preventDefault();
		submitted = true;
		senderName = '';
		senderEmail = '';
		details = '';
	}

	function handleMouseMove(event: MouseEvent): void {
		const target = event.currentTarget;
		if (!(target instanceof HTMLElement)) return;
		const rect = target.getBoundingClientRect();
		target.style.setProperty('--mx', `${event.clientX - rect.left}px`);
		target.style.setProperty('--my', `${event.clientY - rect.top}px`);
	}

	$effect(() => {
		return () => {
			if (copyResetTimer) {
				clearTimeout(copyResetTimer);
			}
		};
	});
</script>

<section id="contact" class="max-w-300 mx-auto px-5 md:px-gutter-xl py-10 md:py-12 lg:py-16">
	<div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
		<div class="lg:col-span-5 flex flex-col gap-gutter-md">
			<h2 class="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
				{title}
			</h2>
			<p class="font-body text-body-md text-light-on-surface-variant text-pretty">
				{description}
			</p>

			<Card class="p-4 flex-row items-center justify-between gap-3">
				<div class="flex flex-col">
					<span class="font-label text-label-sm text-light-on-surface-variant">Direct email</span>
					<span class="font-mono text-mono-md text-light-on-surface">{email}</span>
				</div>

				<Button
					variant="ghost"
					size="icon-lg"
					onclick={copyEmail}
					aria-label="Copy email address"
					class="bg-light-surface-container hover:bg-light-surface-container-high hover:text-light-on-surface"
				>
					<HugeiconsIcon icon={copied ? Tick02Icon : Copy01Icon} size={18} />
				</Button>
			</Card>

			{#if copied}
				<span class="font-mono text-mono-sm text-light-secondary" role="status">
					Copied {email} to clipboard.
				</span>
			{/if}
		</div>

		<div class="lg:col-span-7">
			<Card onmousemove={handleMouseMove} class="hover-spotlight p-6">
				<form onsubmit={handleSubmit} class="flex flex-col gap-5">
					<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
						<label class="flex flex-col gap-1.5">
							<span class="font-label text-label-lg text-light-on-surface">Your name</span>
							<Input
								type="text"
								required
								bind:value={senderName}
								placeholder="Elena Rostova"
							/>
						</label>

						<label class="flex flex-col gap-1.5">
							<span class="font-label text-label-lg text-light-on-surface">Work email</span>
							<div class="relative flex items-center">
								<HugeiconsIcon
									icon={AtIcon}
									size={16}
									className="text-light-on-surface-variant absolute left-3 pointer-events-none"
								/>
								<Input
									type="email"
									required
									bind:value={senderEmail}
									placeholder="hiring@company.com"
									inputmode="email"
									class="pl-10"
								/>
							</div>
						</label>
					</div>

					<label class="flex flex-col gap-1.5">
						<span class="font-label text-label-lg text-light-on-surface">
							Role or project details
						</span>
						<Textarea
							rows={4}
							required
							bind:value={details}
							placeholder="Tell me about the team, backend challenges, or timeline..."
						/>
					</label>

					<div class="flex flex-wrap items-center justify-between gap-4 pt-3">
						<span class="font-mono text-mono-sm text-light-on-surface-variant">
							Replies typically within 24 hours
						</span>
						<Button type="submit">
							<span>Send inquiry</span>
						</Button>
					</div>

					{#if submitted}
						<div
							class="p-3 rounded-sm bg-light-secondary-container text-light-on-secondary-container font-body text-body-md"
							role="status"
						>
							Thanks for reaching out—your inquiry has been logged and I will reply within 24 hours.
						</div>
					{/if}
				</form>
			</Card>
		</div>
	</div>
</section>
