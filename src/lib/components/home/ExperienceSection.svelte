<script lang="ts">
  import { HugeiconsIcon } from "@hugeicons/svelte";
  import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
  import { Card } from "#lib/components/ui/card";
  import type { ExperienceItem } from "#lib/data/home";

  interface Props {
    items: readonly ExperienceItem[];
  }

  let { items }: Props = $props();

  function handleMouseMove(event: MouseEvent): void {
    const target = event.currentTarget;
    if (!(target instanceof HTMLElement)) return;
    const rect = target.getBoundingClientRect();
    target.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    target.style.setProperty("--my", `${event.clientY - rect.top}px`);
  }
</script>

<section id="experience" class="border-t border-light-outline-variant/35">
  <div class="max-w-300 mx-auto px-5 md:px-gutter-xl py-10 md:py-12 lg:py-16">
    <div
      class="flex flex-col md:flex-row md:items-end justify-between gap-2 md:gap-gutter-md mb-6 md:mb-8 lg:mb-10"
    >
      <h2 class="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
        Recent Experience
      </h2>
      <a
        href="/about#resume"
        class="inline-flex items-center gap-1 font-label text-label-lg text-light-primary hover:underline"
      >
        <span>View full resume &amp; bio</span>
        <HugeiconsIcon icon={ArrowRight02Icon} size={16} />
      </a>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 items-stretch">
      {#each items as item (item.id)}
        <Card
          as="article"
          interactive
          onmousemove={handleMouseMove}
          class="hover-spotlight p-4 md:p-5 gap-1.5 md:gap-2"
        >
          <span class="font-mono text-mono-sm text-light-primary tabular-nums">
            {item.period}
          </span>
          <h3 class="font-headline text-title-lg text-light-on-surface">{item.role}</h3>
          <p class="font-body text-label-lg text-light-outline">{item.company}</p>
          <p class="font-body text-body-md text-light-on-surface-variant pt-1">
            {item.summary}
          </p>
        </Card>
      {/each}
    </div>
  </div>
</section>
