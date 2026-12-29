<script lang="ts">
  import { Cancel01Icon } from '@hugeicons/core-free-icons';
  import { HugeiconsIcon } from '@hugeicons/svelte';

  import { Button } from '#lib/components/ui/button';
  import * as Card from '#lib/components/ui/card';
  import type { ProjectItem } from '#lib/data/projects';

  interface Props {
    project: ProjectItem;
    headingTag?: 'h2' | 'h3';
    onClose: () => void;
  }

  let { project, headingTag = 'h3', onClose }: Props = $props();
</script>

<Card.Root
  id="architecture-drawer"
  class="mt-6 filter-[drop-shadow(4px_4px_0px_rgba(var(--shadow-tint),0.14))] dark:filter-[drop-shadow(4px_4px_0px_rgba(var(--shadow-tint),0.22))]"
  surfaceClass="gap-4 p-6"
>
  <Card.Header class="gap-1">
    <span class="text-mono-sm text-secondary font-mono">
      PROJECT NOTES
    </span>
    <Card.Title class="font-headline text-headline-md text-on-surface">
      <svelte:element this={headingTag}>{project.title}</svelte:element>
    </Card.Title>
    <Card.Action>
      <Button
        variant="ghost"
        size="icon"
        onclick={onClose}
        aria-label="Close project notes"
        class="bg-surface-container hover:bg-surface-container-high hover:text-on-surface ease-state-change transition-colors duration-150"
      >
        <HugeiconsIcon icon={Cancel01Icon} size={16} />
      </Button>
    </Card.Action>
  </Card.Header>

  <Card.Content class="flex flex-col gap-4">
    <p class="font-body text-body-md text-on-surface-variant max-w-prose">
      {project.notesBody}
    </p>
    <div
      class="text-mono-md text-on-surface bg-surface-container rounded-sm p-4 font-mono"
    >
      {project.notesMetrics}
    </div>
  </Card.Content>
</Card.Root>
