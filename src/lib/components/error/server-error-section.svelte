<script lang="ts">
  import { RefreshIcon } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';

  import error500DarkImage from '#lib/assets/errors/error-500-dark.jpg?enhanced';
  import error500LightImage from '#lib/assets/errors/error-500-light.jpg?enhanced';
  import { Badge } from '#lib/components/ui/badge';
  import { Button } from '#lib/components/ui/button';
  import { HighlightedText } from '#lib/components/ui/highlighted-text';

  import ErrorIllustration from './error-illustration.svelte';

  interface Props {
    status?: number;
    message?: string;
  }

  let { status = 500, message }: Props = $props();

  const statusLabel = $derived(
    status >= 500 ? 'Server Error' : (message ?? 'Error'),
  );

  const retryRequest = (): void => {
    window.location.reload();
  };
</script>

<section class="flex flex-1 items-center">
  <div
    class="px-gutter-lg lg:px-page-margin max-w-page mx-auto w-full py-16 lg:py-20"
  >
    <div class="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
      <div class="lg:col-span-7">
        <div class="mb-5">
          <Badge variant="error">HTTP {status} · {statusLabel}</Badge>
        </div>

        <h1
          class="font-display text-display-lg-mobile lg:text-display-lg text-on-surface mb-6 max-w-2xl text-balance"
        >
          <span class="text-error">{status}</span> — Something broke
          <HighlightedText variant="squiggle" size="lg">
            on our end
          </HighlightedText>.
        </h1>

        <p
          class="font-body text-body-lg text-on-surface-variant mb-8 max-w-prose text-pretty"
        >
          Our server tripped over a loose wire and dropped this request. Give it
          a quick retry or head back to safety.
        </p>

        <div class="flex flex-wrap items-center gap-4">
          <Button
            onclick={retryRequest}
            class="ease-state-change -rotate-1 transition-all duration-150 hover:rotate-0"
          >
            <HugeiconsIcon icon={RefreshIcon} size={16} class="shrink-0" />
            <span>Retry request</span>
          </Button>

          <Button
            href="/"
            variant="secondary"
            class="ease-state-change rotate-1 transition-all duration-150 hover:rotate-0"
          >
            <span>Back to work</span>
          </Button>
        </div>
      </div>

      <div class="lg:col-span-5">
        <ErrorIllustration
          lightSrc={error500LightImage}
          darkSrc={error500DarkImage}
          alt="Playful illustration of a dizzy retro server mascot with a bandage and comic sparks"
          statusTag="status: needs coffee"
          variant="error"
        />
      </div>
    </div>
  </div>
</section>
