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
  - Compute derived values with `$derived(...)` or `$derived.by(...)`.
  - Never use `$effect` to synchronize state that can be derived. Reserve `$effect` strictly for external side effects (DOM APIs, third-party libraries, subscriptions) and return a cleanup function when needed.
- **Shared reactive logic**:
  - Place reusable rune-based state or hooks in `.svelte.ts` files under `src/lib/hooks/` (e.g., `use-feature.svelte.ts`).
- **Event handling & control flow**:
  - Use standard DOM event attributes (`onclick`, `oninput`, `onsubmit`) instead of `on:event` directives.
  - Always provide a unique, stable key in `{#each items as item (item.id)}` blocks (avoid array index keys unless the list is static).
- **Styling & Design System**:
  - Follow the tokens, typography, spacing, and dual light/dark theme rules in `DESIGN.md`.
  - Merge Tailwind classes with `cn(...)` from `#lib/utils` and reuse primitives in `src/lib/components/ui/` when appropriate.
- **Accessibility**:
  - Use semantic HTML (`<main>`, `<nav>`, `<header>`, `<section>`, `<button>` for actions, `<a href>` for navigation).
  - Ensure interactive controls have accessible labels (`aria-label` for icon-only buttons), visible focus rings, and keyboard support.
- **SvelteKit conventions**:
  - Type route files using generated `./$types` (`PageProps`, `LayoutProps`, `PageLoad`, `PageServerLoad`, `Actions`).
  - Keep server-only code, database/API clients, and secrets in `*.server.ts` or `$lib/server/`.

## Verification

- Always run type checking (`bun run check`, which runs `svelte-kit sync && svelte-check --tsconfig ./tsconfig.json`) and any configured linter after finishing a task that modifies TypeScript or Svelte files.
- If any type errors, Svelte compiler errors, or lint errors are reported, fix them first and re-run the check/lint in a loop until it passes with zero errors.
