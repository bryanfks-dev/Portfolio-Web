<script lang="ts">
  import SketchSeparator from './sketch-separator.svelte';

  interface Props {
    text: string;
    delimiter?: string;
    separatorClass?: string;
  }

  let { text, delimiter = ' · ', separatorClass }: Props = $props();

  const parts = $derived(text.split(delimiter));
</script>

{#each parts as part, index (`${index}-${part}`)}
  {#if index > 0}
    <SketchSeparator class={separatorClass} />
  {/if}
  {part}
{/each}
