<script lang="ts">
  import { HugeiconsIcon } from "@hugeicons/svelte";
  import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
  import { Card } from "#lib/components/ui/card";
  import type { ProjectItem } from "#lib/data/home";
  import { cn } from "#lib/utils";

  interface Props {
    project: ProjectItem;
    featuredWideOnTablet?: boolean;
    onSelectNotes?: (project: ProjectItem) => void;
  }

  let { project, featuredWideOnTablet = false, onSelectNotes }: Props = $props();

  function handleMouseMove(event: MouseEvent): void {
    const target = event.currentTarget;
    if (!(target instanceof HTMLElement)) return;
    const rect = target.getBoundingClientRect();
    target.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    target.style.setProperty("--my", `${event.clientY - rect.top}px`);
  }

  function handleDetailsClick(event: MouseEvent): void {
    if (!onSelectNotes) return;
    event.preventDefault();
    onSelectNotes(project);
  }
</script>

<Card
  as="article"
  interactive
  onmousemove={handleMouseMove}
  class={cn(
    "hover-spotlight group h-full p-4 md:p-5 justify-between gap-4 lg:gap-5 transition-colors duration-150 ease-state-change hover:bg-light-surface-container",
    featuredWideOnTablet &&
      "md:col-span-2 md:grid md:grid-cols-12 md:gap-5 md:items-center lg:col-span-1 lg:flex lg:flex-col lg:items-stretch",
  )}
>
  <div
    class={cn(
      "flex flex-col gap-4",
      featuredWideOnTablet && "md:contents lg:flex lg:flex-col lg:gap-4",
    )}
  >
    <div class={cn("overflow-hidden rounded-sm", featuredWideOnTablet && "md:col-span-5")}>
      <img
        src={project.image}
        alt={project.imageAlt}
        class={cn(
          "w-full object-cover transition-transform duration-240 ease-surface-enter group-hover:scale-[1.03]",
          featuredWideOnTablet ? "h-36 md:h-44 lg:h-40" : "h-36 md:h-40",
        )}
      />
    </div>

    <div
      class={cn(
        "flex flex-col gap-2 md:gap-2.5 lg:gap-3",
        featuredWideOnTablet &&
          "md:col-span-7 md:justify-between md:h-full lg:justify-start lg:h-auto",
      )}
    >
      <div class="flex flex-col gap-2 md:gap-2.5 lg:gap-3">
        <header class="flex items-start justify-between gap-3">
          <div class="flex flex-col gap-0.5 md:gap-1">
            <h3 class="font-headline text-title-lg text-light-on-surface">
              {project.title}
            </h3>
            <p class="font-mono text-mono-sm text-light-outline">{project.stack}</p>
          </div>
          <span class="font-mono text-mono-sm text-light-secondary tabular-nums shrink-0">
            {project.year}
          </span>
        </header>

        <p class="font-body text-body-md text-light-on-surface-variant text-pretty">
          {project.summary}
        </p>
      </div>

      {#if featuredWideOnTablet}
        <footer class="pt-1 hidden md:flex lg:hidden items-center justify-between gap-4">
          <span class="font-mono text-mono-sm text-light-outline">{project.category}</span>
          <a
            href={project.href}
            onclick={handleDetailsClick}
            class="inline-flex items-center gap-1 font-label text-label-lg text-light-primary hover:underline rounded-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span>View details</span>
            <HugeiconsIcon
              icon={ArrowRight02Icon}
              size={16}
              className="shrink-0 transition-transform duration-150 ease-state-change group-hover:translate-x-0.5"
            />
          </a>
        </footer>
      {/if}
    </div>
  </div>

  <footer
    class={cn(
      "pt-1 flex items-center justify-between gap-4",
      featuredWideOnTablet && "md:hidden lg:flex",
    )}
  >
    <span class="font-mono text-mono-sm text-light-outline">{project.category}</span>
    <a
      href={project.href}
      onclick={handleDetailsClick}
      class="inline-flex items-center gap-1 font-label text-label-lg text-light-primary hover:underline rounded-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
    >
      <span>View details</span>
      <HugeiconsIcon
        icon={ArrowRight02Icon}
        size={16}
        className="shrink-0 transition-transform duration-150 ease-state-change group-hover:translate-x-0.5"
      />
    </a>
  </footer>
</Card>
