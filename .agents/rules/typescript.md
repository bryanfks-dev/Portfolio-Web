---
trigger: always_on
description: TypeScript coding standards and type-safety conventions for this repository.
---

# TypeScript Conventions

Follow these conventions for all TypeScript (`.ts`, `.svelte.ts`, and `<script lang="ts">`) code in this project.

- **File naming**: Always use `kebab-case` for all `.ts` (and `.svelte.ts`) file names (e.g., `theme-config.ts`, `use-feature.svelte.ts`).
- **Identifier naming**: Always use `camelCase` for variable, parameter, and function names, and `PascalCase` for `interface`, `type`, `enum`, and `class` names.
- **Strict type safety**: `strict: true` is enabled in `tsconfig.json`. Never use `any`; use `unknown` and narrow with type guards, `typeof`, `instanceof`, or schema validation.
- **Type-only imports/exports**: Always use `import type` and `export type` when importing or re-exporting types, interfaces, or type aliases.
- **Explicit boundaries, inferred locals**: Explicitly type function parameters, return types of exported/public functions, and component `Props`. Let TypeScript infer obvious local variables.
- **Interfaces vs. types**: Prefer `interface` for object shapes and component `Props` (especially when extending HTML element attributes); prefer `type` for unions, intersections, mapped types, and utility types.
- **Immutability & literal unions**: Prefer `readonly` properties/arrays and `as const` objects or string literal unions over TypeScript `enum`.
- **Arrow functions**: Always declare standalone, helper, and exported functions as `const name = (...) => { ... }` instead of `function` declarations (excluding class methods).
- **Constructor parameter properties**: Always use TypeScript constructor parameter properties (e.g., `constructor(private readonly mailGateway: MailGateway) {}`) instead of declaring fields separately and assigning them inside the constructor body.
- **Guard clauses & flat control flow**: Always use guard clauses (early `return`, `throw`, or `continue`) to handle invalid inputs, edge cases, and preconditions at the top of a function or block. Avoid deeply nested `if`/`else` chains and unnecessary `else` blocks after a return.
- **No single-line control flow**: Never write single-line `if`/`else` statements or loops (e.g., `if (cond) return;` or `for (...) doSomething();`). Always wrap the body in braces `{ ... }` on separate lines.
- **Nullability & type narrowing**: Avoid non-null assertions (`!`) and unsafe type casts (`as Foo`). Use guard clauses, optional chaining (`?.`), nullish coalescing (`??`), and exhaustive `switch` checks (`never`) for discriminated unions.
- **Imports**: Use the `#lib` / `#lib/*` subpath imports defined in `package.json` (and SvelteKit's `$app/*`, `$env/*`, `./$types`) rather than deep relative `../../../` paths.
