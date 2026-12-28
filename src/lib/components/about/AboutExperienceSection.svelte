<script lang="ts">
  import { ArrowUpRight01Icon, File02Icon } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';

  import CloudscaleLogo from '#lib/components/icons/CloudscaleLogo.svelte';
  import FincoreLogo from '#lib/components/icons/FincoreLogo.svelte';
  import PayrailLogo from '#lib/components/icons/PayrailLogo.svelte';
  import { Button } from '#lib/components/ui/button';
  import { Card } from '#lib/components/ui/card';
  import type { DetailedExperienceItem } from '#lib/data/about';

  interface Props {
    subtitle: string;
    items: readonly DetailedExperienceItem[];
  }

  let { subtitle, items }: Props = $props();

  const handlePrintResume = (): void => {
    window.print();
  };

  const handleMouseMove = (event: MouseEvent): void => {
    const target = event.currentTarget;
    if (!(target instanceof HTMLElement)) return;
    const rect = target.getBoundingClientRect();
    target.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    target.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };
</script>

<section
  id="resume"
  class="md:px-gutter-xl mx-auto w-full max-w-300 px-5 py-10 md:py-12 lg:py-16"
>
  <div
    class="gap-gutter-md mb-8 flex flex-col justify-between sm:flex-row sm:items-end"
  >
    <div class="flex flex-col gap-2">
      <h2
        class="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface"
      >
        Experience &amp; Resume
      </h2>
      <p class="font-body text-body-md text-light-on-surface-variant">
        {subtitle}
      </p>
    </div>

    <Button
      variant="secondary"
      onclick={handlePrintResume}
      class="self-start sm:self-auto"
    >
      <HugeiconsIcon icon={File02Icon} size={16} className="shrink-0" />
      <span>View printable resume</span>
    </Button>
  </div>

  <div class="flex flex-col gap-4">
    {#each items as item (item.id)}
      <Card
        as="article"
        interactive
        onmousemove={handleMouseMove}
        class="hover-spotlight grid grid-cols-1 items-start gap-4 p-6 md:grid-cols-12"
      >
        <div class="flex items-start gap-3.5 md:col-span-4">
          <div
            class="bg-light-surface-container mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-sm"
            aria-hidden="true"
            title={item.company}
          >
            {#if item.id === 'payrail'}
              <PayrailLogo />
            {:else if item.id === 'cloudscale'}
              <CloudscaleLogo />
            {:else}
              <FincoreLogo />
            {/if}
          </div>

          <div class="flex min-w-0 flex-col gap-1">
            <span
              class="text-mono-sm text-light-primary font-mono tabular-nums"
            >
              {item.period}
            </span>
            <h3 class="font-headline text-title-lg text-light-on-surface">
              {item.role}
            </h3>

            {#if item.companyUrl}
              <div
                class="font-body text-label-lg flex flex-wrap items-center gap-x-1.5 gap-y-0.5"
              >
                <a
                  href={item.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit {item.company} website"
                  class="text-light-on-surface hover:text-light-primary ease-state-change focus-visible:outline-light-primary inline-flex items-center gap-1 rounded-xs transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <span>{item.company}</span>
                  <HugeiconsIcon
                    icon={ArrowUpRight01Icon}
                    size={15}
                    className="text-light-primary shrink-0"
                  />
                </a>
                <span class="text-light-outline" aria-hidden="true">·</span>
                <span class="text-light-outline">{item.location}</span>
              </div>
            {:else}
              <span class="font-body text-label-lg text-light-outline">
                {item.company} · {item.location}
              </span>
            {/if}
          </div>
        </div>

        <div class="flex flex-col gap-2 md:col-span-8">
          <p
            class="font-body text-body-md text-light-on-surface-variant text-pretty"
          >
            {item.summary}
          </p>
        </div>
      </Card>
    {/each}
  </div>
</section>
