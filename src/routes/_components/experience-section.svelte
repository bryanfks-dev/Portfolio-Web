<script lang="ts">
  import { ArrowRight02Icon, File01Icon } from "@hugeicons/core-free-icons";
  import { HugeiconsIcon } from "@hugeicons/svelte";

  import CloudscaleLogo from "#lib/components/icons/cloudscale-logo.svelte";
  import FincoreLogo from "#lib/components/icons/fincore-logo.svelte";
  import PayrailLogo from "#lib/components/icons/payrail-logo.svelte";
  import QuestionMarkSketch from "#lib/components/icons/question-mark-sketch.svelte";
  import { UnderlinedText } from "#lib/components/ui/underlined-text";
  import { Card } from "#lib/components/ui/card";
  import type { ExperienceItem } from "#lib/data/about";
  import { cn } from "#lib/utils";
  import Paperclip from "#lib/components/icons/paperclip.svelte";

  interface Props {
    items: readonly ExperienceItem[];
  }

  let { items }: Props = $props();

  const tiltClasses = ["md:-rotate-1", "md:rotate-1", "md:-rotate-1"] as const;
</script>

<section id="experience" class="border-outline-variant/35 border-t">
  <div class="px-gutter-lg lg:px-page-margin max-w-page mx-auto py-16">
    <div
      class="gap-gutter-md mb-10 flex flex-col justify-between sm:flex-row sm:items-end"
    >
      <h2
        class="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface"
      >
        Where I've
        <UnderlinedText>Been</UnderlinedText>
        <QuestionMarkSketch
          class="text-primary -mt-1 ml-0.5 inline-block h-7 w-5 rotate-6 align-middle"
        />
      </h2>

      <a
        href="/about#resume"
        class="group font-label text-label-lg text-primary decoration-primary/60 hover:decoration-primary focus-visible:outline-primary ease-state-change inline-flex shrink-0 items-center gap-1.5 rounded-xs underline decoration-dashed underline-offset-4 transition-all duration-150 hover:-translate-y-0.5 hover:-rotate-1 focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        <HugeiconsIcon
          icon={File01Icon}
          size={16}
          class="shrink-0 transition-transform duration-150 ease-state-change group-hover:-rotate-12"
        />
        <span>View full resume &amp; bio</span>
        <HugeiconsIcon
          icon={ArrowRight02Icon}
          size={16}
          class="shrink-0 transition-transform duration-150 ease-state-change group-hover:translate-x-1"
        />
      </a>
    </div>

    <div class="grid grid-cols-1 items-stretch gap-6 pt-2 md:grid-cols-3">
      {#each items as item, index (item.id)}
        <Card
          as="article"
          class={cn(
            "group h-full filter-[drop-shadow(4px_4px_0px_rgba(var(--shadow-tint),0.16))] dark:filter-[drop-shadow(4px_4px_0px_rgba(var(--shadow-tint),0.24))] transition-all duration-240 ease-surface-enter hover:rotate-0 hover:-translate-y-1",
            tiltClasses[index % tiltClasses.length],
          )}
          surfaceClass="p-5 gap-2.5"
        >
          {#snippet accent()}
            <Paperclip
              class="ease-state-change pointer-events-none absolute -top-3 right-4 z-20 rotate-12 transition-transform duration-150 group-hover:scale-110"
            />
          {/snippet}

          <div class="border-outline-variant/70 border-b border-dashed pb-2">
            <span
              class="bg-on-primary-container/30 border-on-surface/20 dark:bg-primary/15 dark:border-primary/40 text-mono-sm text-on-surface inline-flex items-center rounded-sm border px-2 py-0.5 font-mono tabular-nums"
            >
              {item.period}
            </span>
          </div>

          <h3 class="font-headline text-title-lg text-on-surface">
            {item.role}
          </h3>
          <div class="flex items-center gap-2">
            <span
              class="bg-primary/15 border-primary/35 text-primary inline-flex size-6 shrink-0 items-center justify-center rounded-xs border"
              aria-hidden="true"
            >
              {#if item.id === "payrail"}
                <PayrailLogo class="size-3.5" />
              {:else if item.id === "cloudscale"}
                <CloudscaleLogo class="size-3.5" />
              {:else}
                <FincoreLogo class="size-3.5" />
              {/if}
            </span>
            <p class="font-body text-label-lg text-primary">
              {item.company}
            </p>
          </div>
          <p class="font-body text-body-md text-on-surface-variant pt-0.5">
            {item.summary}
          </p>
        </Card>
      {/each}
    </div>
  </div>
</section>
