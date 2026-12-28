<script lang="ts">
  import { ArrowLeft02Icon } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';

  import { UnderlinedText } from '#lib/components/ui/underlined-text';
  import { Badge } from '#lib/components/ui/badge';
  import { Button } from '#lib/components/ui/button';
</script>

<section class="flex flex-1 items-center">
  <div class="md:px-gutter-xl mx-auto w-full max-w-300 px-5 py-16 md:py-20">
    <div class="mb-5">
      <Badge>HTTP 404 · Not Found</Badge>
    </div>

    <h1
      class="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface mb-6 max-w-3xl text-balance"
    >
      <span class="text-light-primary">404</span> — That page
      <UnderlinedText size="lg">isn't here</UnderlinedText>.
    </h1>

    <p
      class="font-body text-body-md md:text-body-lg text-light-on-surface-variant mb-8 max-w-prose text-pretty"
    >
      The URL you opened may have moved or doesn't exist in the server.
    </p>

    <div class="flex flex-wrap items-center gap-4">
      <Button href="/" class="-rotate-1 hover:rotate-0">
        <HugeiconsIcon icon={ArrowLeft02Icon} size={16} className="shrink-0" />
        <span>Back to work</span>
      </Button>

      <Button
        href="/projects"
        variant="secondary"
        class="rotate-1 hover:rotate-0"
      >
        <span>View all projects</span>
      </Button>
    </div>
  </div>
</section>
