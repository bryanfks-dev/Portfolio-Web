<script lang="ts">
  import { ArrowRight02Icon } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';

  import { Card } from '#lib/components/ui/card';
  import type { ExperienceItem } from '#lib/data/about';

  interface Props {
    items: readonly ExperienceItem[];
  }

  let { items }: Props = $props();

  const handleMouseMove = (event: MouseEvent): void => {
    const target = event.currentTarget;
    if (!(target instanceof HTMLElement)) return;
    const rect = target.getBoundingClientRect();
    target.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    target.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };
</script>

<section id="experience" class="border-light-outline-variant/35 border-t">
  <div class="md:px-gutter-xl mx-auto max-w-300 px-5 py-10 md:py-12 lg:py-16">
    <div
      class="md:gap-gutter-md mb-6 flex flex-col justify-between gap-2 md:mb-8 md:flex-row md:items-end lg:mb-10"
    >
      <h2
        class="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface"
      >
        Recent Experience
      </h2>
      <a
        href="/about#resume"
        class="font-label text-label-lg text-light-primary inline-flex items-center gap-1 hover:underline"
      >
        <span>View full resume &amp; bio</span>
        <HugeiconsIcon icon={ArrowRight02Icon} size={16} />
      </a>
    </div>

    <div class="grid grid-cols-1 items-stretch gap-4 md:grid-cols-3 md:gap-6">
      {#each items as item (item.id)}
        <Card
          as="article"
          interactive
          onmousemove={handleMouseMove}
          class="hover-spotlight gap-1.5 p-4 md:gap-2 md:p-5"
        >
          <span class="text-mono-sm text-light-primary font-mono tabular-nums">
            {item.period}
          </span>
          <h3 class="font-headline text-title-lg text-light-on-surface">
            {item.role}
          </h3>
          <p class="font-body text-label-lg text-light-outline">
            {item.company}
          </p>
          <p class="font-body text-body-md text-light-on-surface-variant pt-1">
            {item.summary}
          </p>
        </Card>
      {/each}
    </div>
  </div>
</section>
