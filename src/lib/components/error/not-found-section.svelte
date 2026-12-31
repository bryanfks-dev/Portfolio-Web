<script lang="ts">
  import { ArrowLeft02Icon } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';

  import error404DarkImage from '#lib/assets/errors/error-404-dark.jpg?enhanced';
  import error404LightImage from '#lib/assets/errors/error-404-light.jpg?enhanced';
  import { Button } from '#lib/components/ui/button';
  import { HighlightedText } from '#lib/components/ui/highlighted-text';
  import { SketchSeparatedText } from '#lib/components/ui/sketch-mark';
  import { ERROR_CONTENT } from '#lib/data/error';

  import ErrorIllustration from './error-illustration.svelte';
</script>

<section class="flex flex-1 items-center">
  <div
    class="px-gutter-lg lg:px-page-margin max-w-page mx-auto w-full py-16 lg:py-20"
  >
    <div class="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
      <div class="lg:col-span-7">
        <div class="mb-5">
          <HighlightedText
            variant="marker"
            class="text-mono-sm text-primary font-mono tracking-wider tabular-nums"
          >
            <SketchSeparatedText text={ERROR_CONTENT.notFound.tag} />
          </HighlightedText>
        </div>

        <h1
          class="font-display text-display-lg-mobile lg:text-display-lg text-on-surface mb-6 max-w-2xl text-balance"
        >
          <span class="text-primary">{ERROR_CONTENT.notFound.titlePrefix}</span>
          {ERROR_CONTENT.notFound.titleMiddle}
          <HighlightedText variant="squiggle" size="lg">
            {ERROR_CONTENT.notFound.titleHighlight}
          </HighlightedText>.
        </h1>

        <p
          class="font-body text-body-lg text-on-surface-variant mb-8 max-w-prose text-pretty"
        >
          {ERROR_CONTENT.notFound.description}
        </p>

        <div class="flex flex-wrap items-center gap-4">
          <Button
            href="/"
            class="ease-state-change -rotate-1 transition-all duration-150 hover:rotate-0"
          >
            <HugeiconsIcon icon={ArrowLeft02Icon} size={16} class="shrink-0" />
            <span>{ERROR_CONTENT.notFound.primaryCtaLabel}</span>
          </Button>

          <Button
            href="/projects"
            variant="secondary"
            class="ease-state-change rotate-1 transition-all duration-150 hover:rotate-0"
          >
            <span>{ERROR_CONTENT.notFound.secondaryCtaLabel}</span>
          </Button>
        </div>
      </div>

      <div class="lg:col-span-5">
        <ErrorIllustration
          lightSrc={error404LightImage}
          darkSrc={error404DarkImage}
          alt={ERROR_CONTENT.notFound.illustrationAlt}
          statusTag={ERROR_CONTENT.notFound.statusTag}
        />
      </div>
    </div>
  </div>
</section>
