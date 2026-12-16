<script lang="ts">
  import "../lib/styles/global.css";
  import favicon from "#lib/assets/favicon.svg";
  import type { LayoutProps } from "./$types";

  let { children }: LayoutProps = $props();
</script>

<svelte:head>
  <meta name="application-name" content="My Portfolio" />
  <meta name="author" content="Bryan Fernando Kurniawan Suhartono" />
  <meta name="robots" content="index,follow" />
  <link rel="icon" href={favicon} />
</svelte:head>

{@render children()}
