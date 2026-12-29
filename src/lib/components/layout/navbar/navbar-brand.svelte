<script lang="ts">
  import { TerminalBadge } from '#lib/components/ui/terminal-badge';

  interface Props {
    brand: string;
  }

  let { brand }: Props = $props();

  const brandParts = $derived.by(() => {
    const dotIndex = brand.indexOf('.');
    if (dotIndex === -1) {
      return { prefix: brand, suffix: '' };
    }
    return {
      prefix: brand.slice(0, dotIndex),
      suffix: brand.slice(dotIndex),
    };
  });
</script>

<a
  href="/"
  class="group focus-visible:outline-primary inline-flex shrink-0 items-center gap-2.5 justify-self-start rounded-xs focus-visible:outline-2 focus-visible:outline-offset-2"
>
  <TerminalBadge
    size="sm"
    class="ease-state-change transition-transform duration-150"
  />
  <span
    class="font-headline text-title-lg text-on-surface tracking-tight"
  >
    {brandParts.prefix}{#if brandParts.suffix}
      <span class="text-primary">
        {brandParts.suffix}
      </span>
    {/if}
  </span>
</a>
