<script lang="ts">
  import { StationeryDoodle } from '#lib/components/ui/stationery-doodle';
</script>

<div
  aria-hidden="true"
  class="pointer-events-none absolute inset-0 z-0 overflow-hidden"
>
  <div class="max-w-page relative mx-auto h-full w-full">
    <!-- Hero area: left margin outside headline (2xl+) & right open hero space -->
    <StationeryDoodle
      variant="pencil"
      size="md"
      class="hidden 2xl:block absolute top-16 -left-24 rotate-18 opacity-65 drop-shadow-sm dark:opacity-55"
    />
    <StationeryDoodle
      variant="ruler"
      size="md"
      class="hidden 2xl:block absolute top-28 -left-28 -rotate-12 opacity-55 drop-shadow-sm dark:opacity-45"
    />
    <StationeryDoodle
      variant="blueprint-card"
      size="lg"
      class="absolute top-14 right-3 w-22 -rotate-6 opacity-30 drop-shadow-sm md:top-16 md:right-12 md:w-34 md:opacity-50 dark:opacity-25 md:dark:opacity-40"
    />
    <StationeryDoodle
      variant="technical-pen"
      size="md"
      class="absolute top-36 right-2 w-20 rotate-14 opacity-35 drop-shadow-sm md:top-44 md:right-6 md:w-28 md:opacity-60 dark:opacity-25 md:dark:opacity-50"
    />

    <!-- Between Hero & Projects (clear of "View all projects" button) -->
    <StationeryDoodle
      variant="schema-note"
      size="md"
      class="absolute top-[23%] right-5 w-20 rotate-5 opacity-30 md:top-[25%] md:right-[24%] md:w-28 md:opacity-45 dark:opacity-25 md:dark:opacity-35"
    />

    <!-- Tools of the Trade open space (visible across mobile/tablet & desktop) -->
    <StationeryDoodle
      variant="blueprint-card"
      size="md"
      class="hidden md:block absolute top-[70%] left-[42%] -rotate-4 opacity-45 drop-shadow-sm dark:opacity-35"
    />
    <StationeryDoodle
      variant="highlighter"
      size="md"
      class="absolute top-[84%] left-4 w-20 rotate-12 opacity-30 drop-shadow-sm md:top-[73%] md:left-[53%] md:w-28 md:opacity-55 dark:opacity-25 md:dark:opacity-45"
    />
    <StationeryDoodle
      variant="sticky-note"
      size="md"
      class="absolute top-[69%] right-5 w-20 rotate-6 opacity-30 drop-shadow-sm md:right-[22%] md:w-28 md:opacity-55 dark:opacity-25 md:dark:opacity-45"
    />
    <StationeryDoodle
      variant="tape"
      size="sm"
      class="absolute top-[67%] right-3 w-16 -rotate-14 opacity-30 md:right-[20%] md:w-20 md:opacity-50 dark:opacity-25 md:dark:opacity-40"
    />
    <StationeryDoodle
      variant="compass"
      size="md"
      class="absolute top-[50%] left-3 w-16 -rotate-12 opacity-30 md:top-[70%] md:right-12 md:left-auto md:w-28 md:opacity-50 dark:opacity-25 md:dark:opacity-40"
    />

    <!-- Lower outer margins beside Experience cards (2xl+) -->
    <StationeryDoodle
      variant="schema-note"
      size="md"
      class="hidden 2xl:block absolute bottom-24 -left-24 rotate-4 opacity-55 drop-shadow-sm dark:opacity-45"
    />
    <StationeryDoodle
      variant="scissors"
      size="md"
      class="hidden 2xl:block absolute -right-24 bottom-20 rotate-16 opacity-60 drop-shadow-sm dark:opacity-50"
    />
  </div>
</div>
