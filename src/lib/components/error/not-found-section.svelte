<script lang="ts">
  import { ArrowLeft02Icon } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';

  import error404Image from '#lib/assets/error-404-light.jpg?enhanced';
  import { Badge } from '#lib/components/ui/badge';
  import { Button } from '#lib/components/ui/button';
  import { UnderlinedText } from '#lib/components/ui/underlined-text';

  import ErrorIllustration from './error-illustration.svelte';
</script>

<section class="flex flex-1 items-center">
  <div
    class="px-gutter-lg lg:px-page-margin max-w-page mx-auto w-full py-16 lg:py-20"
  >
    <div class="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
      <div class="lg:col-span-7">
        <div class="mb-5">
          <Badge>HTTP 404 · Lost in Transit</Badge>
        </div>

        <h1
          class="font-display text-display-lg-mobile lg:text-display-lg text-on-surface mb-6 max-w-2xl text-balance"
        >
          <span class="text-primary">404</span> — That page
          <UnderlinedText variant="squiggle" size="lg">isn't here</UnderlinedText>.
        </h1>

        <p
          class="font-body text-body-lg text-on-surface-variant mb-8 max-w-prose text-pretty"
        >
          Looks like this route wandered off the map. The URL you opened may
          have moved or doesn't exist in the server.
        </p>

        <div class="flex flex-wrap items-center gap-4">
          <Button
            href="/"
            class="ease-state-change -rotate-1 transition-all duration-150 hover:rotate-0"
          >
            <HugeiconsIcon icon={ArrowLeft02Icon} size={16} class="shrink-0" />
            <span>Back to work</span>
          </Button>

          <Button
            href="/projects"
            variant="secondary"
            class="ease-state-change rotate-1 transition-all duration-150 hover:rotate-0"
          >
            <span>View all projects</span>
          </Button>
        </div>
      </div>

      <div class="lg:col-span-5">
        <ErrorIllustration
          src={error404Image}
          alt="Playful illustration of a retro terminal mascot holding a map with a question mark"
          statusTag="route: /dev/null"
        />
      </div>
    </div>
  </div>
</section>
