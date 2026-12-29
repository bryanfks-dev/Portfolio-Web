---
trigger: always_on
description: TypeScript, Svelte 5, and SvelteKit coding standards and best practices for this repository.
---

# TypeScript & Svelte Coding Conventions

Follow these conventions for all TypeScript (`.ts`) and Svelte (`.svelte`, `.svelte.ts`) code in this project.

## TypeScript Best Practices

- **Strict type safety**: `strict: true` is enabled in `tsconfig.json`. Never use `any`; use `unknown` and narrow with type guards, `typeof`, `instanceof`, or schema validation.
- **Type-only imports/exports**: Always use `import type` and `export type` when importing or re-exporting types, interfaces, or type aliases.
- **Explicit boundaries, inferred locals**: Explicitly type function parameters, return types of exported/public functions, and component `Props`. Let TypeScript infer obvious local variables.
- **Interfaces vs. types**: Prefer `interface` for object shapes and component `Props` (especially when extending HTML element attributes); prefer `type` for unions, intersections, mapped types, and utility types.
- **Immutability & literal unions**: Prefer `readonly` properties/arrays and `as const` objects or string literal unions over TypeScript `enum`.
- **Arrow functions**: Always declare standalone, helper, and exported functions as `const name = (...) => { ... }` instead of `function` declarations (excluding class methods).
- **Guard clauses & flat control flow**: Always use guard clauses (early `return`, `throw`, or `continue`) to handle invalid inputs, edge cases, and preconditions at the top of a function or block. Avoid deeply nested `if`/`else` chains and unnecessary `else` blocks after a return.
- **Nullability & type narrowing**: Avoid non-null assertions (`!`) and unsafe type casts (`as Foo`). Use guard clauses, optional chaining (`?.`), nullish coalescing (`??`), and exhaustive `switch` checks (`never`) for discriminated unions.
- **Imports**: Use the `#lib` / `#lib/*` subpath imports defined in `package.json` (and SvelteKit's `$app/*`, `$env/*`, `./$types`) rather than deep relative `../../../` paths.

## Svelte 5 & SvelteKit Best Practices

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
- **Event handling & control flow**:
  - Use standard DOM event attributes (`onclick`, `oninput`, `onsubmit`) instead of `on:event` directives.
  - Always provide a unique, stable key in `{#each items as item (item.id)}` blocks (avoid array index keys unless the list is static).
- **Styling, Design System & shadcn-svelte**:
  - Follow the tokens, typography, spacing, and light/dark theme rules in `DESIGN.md` and `src/lib/styles/global.css`.
  - Always use `shadcn-svelte` components from `src/lib/components/ui/` (installing missing primitives with `bunx shadcn-svelte add <component>`) instead of raw unstyled `<button>` or card containers.
  - When a `shadcn-svelte` component's default styling differs from the Stitch design system, update the shared `shadcn-svelte` component in `src/lib/components/ui/` so it matches Stitch globally; if a style difference only applies to one specific usage, pass the override via `class` in the local component.
  - Merge Tailwind classes with `cn(...)` from `#lib/utils`.
  - Always check Tailwind CSS class suggestions and canonical class names (e.g., Tailwind v4 canonical utilities and design-system tokens) after creating or editing `class` attributes, and auto-apply valid suggestions.
- **Icons & SVGs**:
  - Never embed raw `<svg>` markup directly inside page or feature components.
  - Always search `@hugeicons/core-free-icons` first for a matching icon and render it with `<HugeiconsIcon />` from `@hugeicons/svelte`.
  - Always use the `class` prop instead of the deprecated `className` prop on `<HugeiconsIcon />`.
  - If no matching Hugeicons icon exists (e.g. custom brand logos or illustrations), create a dedicated reusable Svelte component under `src/lib/components/icons/` and import it instead of inlining `<svg>`.
- **Accessibility**:
  - Use semantic HTML (`<main>`, `<nav>`, `<header>`, `<section>`, `<button>` for actions, `<a href>` for navigation).
  - Ensure interactive controls have accessible labels (`aria-label` for icon-only buttons), visible focus rings, and keyboard support.
  - Always apply `cursor-pointer` (and `disabled:cursor-not-allowed` when disabled) to clickable or hover-interactive elements and UI primitives.
- **SvelteKit conventions**:
  - Type route files using generated `./$types` (`PageProps`, `LayoutProps`, `PageLoad`, `PageServerLoad`, `Actions`).
  - Keep server-only code, database/API clients, and secrets in `*.server.ts` or `$lib/server/`.

## Verification & Formatting

- Always format modified files after completing a task (using the project's configured formatter such as `bun run format`, Prettier, or Biome when available, and keeping consistent indentation/style otherwise).
- Always run type checking (`bun run check`, which runs `svelte-kit sync && svelte-check --tsconfig ./tsconfig.json`) and any configured linter after finishing a task that modifies TypeScript or Svelte files.
- If any type errors, Svelte compiler errors, or lint errors are reported, fix them first and re-run the check/lint in a loop until it passes with zero errors.
