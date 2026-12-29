---
trigger: always_on
description: Svelte 5 runes and SvelteKit conventions for this repository.
---

# Svelte 5 & SvelteKit Conventions

Follow these conventions for all `.svelte`, `.svelte.ts`, and SvelteKit route files.

- **File naming**: Always use `kebab-case` for all `.svelte` component file names (e.g., `hero-section.svelte`, `theme-picker-popup.svelte`).
- **Use Svelte 5 runes exclusively**:
  - Always use `<script lang="ts">`.
  - Use `$state`, `$state.raw` (for large/immutable objects), `$derived`, `$derived.by`, `$effect`, `$props`, and `$bindable`.
  - Never use legacy Svelte 4 patterns (`export let`, `$:` reactive statements, `createEventDispatcher`, `$$props`, `$$restProps`, or `<slot>`).
- **Typed props & snippets**:
  - Define a `Props` interface, destructure with `$props()`, and accept `Snippet` props instead of `<slot>`:
    ```svelte
    <script lang="ts">
      import type { Snippet } from 'svelte';
      import type { HTMLAttributes } from 'svelte/elements';

      interface Props extends HTMLAttributes<HTMLDivElement> {
        title: string;
        children?: Snippet;
      }

      let { title, class: className, children, ...rest }: Props = $props();
    </script>
    ```
  - Render snippets with `{@render children?.()}`.
- **Derived state over effects**:
  - Compute derived values with `$derived(...)` or `$derived.by(...)` (use `$derived.by(...)` for complex multi-step logic).
  - Never use `$effect` to update local or derived state. Reserve `$effect` strictly for synchronizing with external systems (DOM manipulation, third-party libraries, network calls, or browser subscriptions) and return a cleanup function when needed.
- **Shared reactive logic**:
  - Place reusable rune-based state or hooks in `.svelte.ts` files under `src/lib/hooks/` (e.g., `use-feature.svelte.ts`).
- **Component colocation**:
  - If a component is tightly coupled to and only used within a single parent component, group the parent and its child component(s) inside a dedicated directory (or place the child component(s) in a subdirectory), rather than leaving them flat alongside unrelated components (e.g., `navbar/navbar.svelte` and `navbar/theme-picker-popup.svelte`).
  - Each component subdirectory must include an `index.ts` barrel file that exports all components inside that directory (e.g., `export { Root, ... }` and named component aliases).
  - Place page-specific components that are only used by a single route inside a `_components/` directory within that route (e.g., `src/routes/_components/`, `src/routes/about/_components/`, `src/routes/projects/_components/`).
  - Keep shared components (used across multiple routes) and error page components (`src/lib/components/error/`) in `src/lib/components/`.
- **Event handling & control flow**:
  - Use standard DOM event attributes (`onclick`, `oninput`, `onsubmit`) instead of `on:event` directives.
  - Always provide a unique, stable key in `{#each items as item (item.id)}` blocks (avoid array index keys unless the list is static).
- **SvelteKit conventions**:
  - Type route files using generated `./$types` (`PageProps`, `LayoutProps`, `PageLoad`, `PageServerLoad`, `Actions`).
  - Keep server-only code, database/API clients, and secrets in `*.server.ts` or `$lib/server/`.
  - For static local images, use SvelteKit's `<enhanced:img>` (`@sveltejs/enhanced-img` with `?enhanced` imports) instead of plain `<img>` tags so images are automatically optimized, sized, and served in modern formats.
