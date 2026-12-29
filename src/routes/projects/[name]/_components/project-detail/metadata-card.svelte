<script lang="ts">
  import PushPin from '#lib/components/icons/push-pin.svelte';
  import * as Card from '#lib/components/ui/card';
  import { cn } from '#lib/utils';

  interface Props {
    label: string;
    value: string;
    accentValue?: boolean;
    tabular?: boolean;
    tilt?: 'left' | 'right';
    pinVariant?: 'left' | 'center' | 'right';
  }

  let {
    label,
    value,
    accentValue = false,
    tabular = false,
    tilt = 'left',
    pinVariant = 'center',
  }: Props = $props();
</script>

<Card.Root
  class={cn(
    'group filter-[drop-shadow(4px_4px_0px_rgba(var(--shadow-tint),0.12))] dark:filter-[drop-shadow(4px_4px_0px_rgba(var(--shadow-tint),0.20))] ease-state-change transition-all duration-150 hover:-translate-y-1 hover:rotate-0',
    tilt === 'left' ? 'md:-rotate-1' : 'md:rotate-1',
  )}
  surfaceClass="gap-1.5 p-4 pt-5"
>
  {#snippet accent()}
    <PushPin
      variant={pinVariant}
      class="ease-state-change pointer-events-none absolute -top-2.5 left-1/2 z-20 -translate-x-1/2 transition-transform duration-150 group-hover:scale-110"
    />
  {/snippet}
  <Card.Header class="gap-0">
    <Card.Description
      class="text-mono-sm text-outline font-mono tracking-wider uppercase"
    >
      {label}
    </Card.Description>
  </Card.Header>
  <Card.Content>
    <Card.Title
      class={cn(
        'font-headline text-title-md',
        accentValue ? 'text-primary' : 'text-on-surface',
        tabular && 'tabular-nums',
      )}
    >
      {value}
    </Card.Title>
  </Card.Content>
</Card.Root>
