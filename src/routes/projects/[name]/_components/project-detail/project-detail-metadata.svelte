<script lang="ts">
  import type { ProjectItem } from '#lib/types/projects';

  import MetadataCard from './metadata-card.svelte';

  interface Props {
    project: ProjectItem;
  }

  let { project }: Props = $props();

  const pinVariants = ['left', 'center', 'right', 'center'] as const;

  const metadataItems = $derived([
    { label: 'Role', value: project.role, accentValue: false, tabular: false },
    { label: 'Year', value: project.year, accentValue: true, tabular: true },
    { label: 'Stack', value: project.stack, accentValue: true, tabular: false },
    {
      label: 'License',
      value: project.license,
      accentValue: false,
      tabular: false,
    },
  ] as const);
</script>

<section
  class="px-gutter-lg lg:px-page-margin max-w-page mx-auto w-full pb-8 md:pb-10 lg:pb-12"
>
  <div class="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
    {#each metadataItems as item, index (item.label)}
      <div class="animate-card-enter h-full" style:--stagger-index={index}>
        <MetadataCard
          label={item.label}
          value={item.value}
          accentValue={item.accentValue}
          tabular={item.tabular}
          tilt={index % 2 === 0 ? 'left' : 'right'}
          pinVariant={pinVariants[index % pinVariants.length]}
        />
      </div>
    {/each}
  </div>
</section>
