---
trigger: always_on
description: Post-edit formatting, type checking, and linting requirements.
---

# Verification & Formatting

- Always format modified files after completing a task (using the project's configured formatter such as `bun run format`, Prettier, or Biome when available, and keeping consistent indentation/style otherwise).
- Always run type checking (`bun run check`, which runs `svelte-kit sync && svelte-check --tsconfig ./tsconfig.json`) and any configured linter after finishing a task that modifies TypeScript or Svelte files.
- If any type errors, Svelte compiler errors, or lint errors are reported, fix them first and re-run the check/lint in a loop until it passes with zero errors.
