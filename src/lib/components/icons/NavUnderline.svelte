<script lang="ts">
    import type { SVGAttributes } from "svelte/elements";

    import { cn } from "#lib/utils";

    interface Props extends SVGAttributes<SVGSVGElement> {}

    let { class: className, ...rest }: Props = $props();
</script>

<svg
    viewBox="0 0 220 12"
    fill="none"
    preserveAspectRatio="none"
    aria-hidden="true"
    class={cn("pointer-events-none", className)}
    {...rest}
>
    <path
        d="M2 8.5C55 2.5 145 2 218 7.5"
        stroke="currentColor"
        stroke-width="3.2"
        stroke-linecap="round"
    />
</svg>
