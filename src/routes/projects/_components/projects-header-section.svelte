<script lang="ts">
  import { Badge } from '#lib/components/ui/badge';
  import { HighlightedText } from '#lib/components/ui/highlighted-text';
</script>

<section class="border-outline-variant/40 border-b">
  <div
    class="px-gutter-lg lg:px-page-margin lg:pt-section max-w-page mx-auto pt-10 pb-10 md:pt-12 md:pb-12"
  >
    <div class="flex max-w-2xl flex-col gap-4">
      <div class="flex flex-wrap items-center gap-3.5">
        <HighlightedText
          variant="marker"
          class="text-mono-sm text-primary font-mono tracking-wider uppercase tabular-nums"
        >
          &gt;_ Ship Log
        </HighlightedText>
        <Badge variant="dashed" tilt="none">Open Source &amp; Production</Badge>
      </div>
      <h1
        class="font-display text-display-lg-mobile lg:text-display-lg text-on-surface"
      >
        All
        <HighlightedText variant="squiggle" size="lg">Projects</HighlightedText>
      </h1>
      <p
        class="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty"
      >
        Backend services, developer tools, and open-source libraries built in
        Go, Rust, and SQL.
      </p>
    </div>
  </div>
</section>
