<script lang="ts">
  import { RefreshIcon } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';

  import { UnderlinedText } from '#lib/components/ui/underlined-text';
  import { Badge } from '#lib/components/ui/badge';
  import { Button } from '#lib/components/ui/button';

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
  <div class="md:px-gutter-xl mx-auto w-full max-w-300 px-5 py-16 md:py-20">
    <div class="mb-5">
      <Badge variant="error">HTTP {status} · {statusLabel}</Badge>
    </div>

    <h1
      class="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface mb-6 max-w-3xl text-balance"
    >
      <span class="text-light-error">{status}</span> — Something broke
      <UnderlinedText size="lg">on our end</UnderlinedText>.
    </h1>

    <p
      class="font-body text-body-md md:text-body-lg text-light-on-surface-variant mb-8 max-w-prose text-pretty"
    >
      An unexpected error interrupted this request. Try reloading the page or
      return to the home page.
    </p>

    <div class="flex flex-wrap items-center gap-4">
      <Button onclick={retryRequest} class="-rotate-1 hover:rotate-0">
        <HugeiconsIcon icon={RefreshIcon} size={16} className="shrink-0" />
        <span>Retry request</span>
      </Button>

      <Button href="/" variant="secondary" class="rotate-1 hover:rotate-0">
        <span>Back to work</span>
      </Button>
    </div>
  </div>
</section>
