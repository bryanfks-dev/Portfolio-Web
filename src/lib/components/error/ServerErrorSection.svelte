<script lang="ts">
  import { RefreshIcon } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';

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
    <p
      class="text-mono-sm text-light-on-surface-variant mb-4 font-mono tabular-nums"
    >
      HTTP {status}
      <span class="text-light-outline mx-1.5">/</span>
      {statusLabel}
    </p>

    <h1
      class="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface mb-6 max-w-3xl text-balance"
    >
      <span class="text-light-error">{status}</span> — Something broke on our
      end.
    </h1>

    <p
      class="font-body text-body-md md:text-body-lg text-light-on-surface-variant mb-8 max-w-prose text-pretty"
    >
      An unexpected error interrupted this request. Try reloading the page or
      return to the home page.
    </p>

    <div class="flex flex-wrap items-center gap-4">
      <Button onclick={retryRequest}>
        <HugeiconsIcon icon={RefreshIcon} size={16} className="shrink-0" />
        <span>Retry request</span>
      </Button>

      <Button href="/" variant="secondary">
        <span>Back to work</span>
      </Button>
    </div>
  </div>
</section>
