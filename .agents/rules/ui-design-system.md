---
trigger: always_on
description: Styling, design system, shadcn-svelte, icons, and accessibility rules.
---

# UI, Design System & Accessibility

## Styling, Design System & shadcn-svelte

- Follow the tokens, typography, spacing, and light/dark theme rules in `DESIGN.md` and `src/lib/styles/global.css`.
- **Mobile-first responsive design**: Always write base Tailwind styles for mobile viewports first and layer larger-screen overrides progressively using min-width breakpoints (`sm:`, `md:`, `lg:`, `xl:`). Avoid desktop-first patterns or `max-*:` breakpoint overrides unless strictly necessary.
- Always use `shadcn-svelte` components from `src/lib/components/ui/` whenever possible (installing missing primitives with `bunx shadcn-svelte add <component>`, e.g., `Button`, `Card`, `Popover`, `DropdownMenu`, `Dialog`, `Input`, `Textarea`, `Badge`) instead of building custom raw HTML controls, popovers, dialogs, inputs, or card containers from scratch.
- When a `shadcn-svelte` component's default styling differs from the Stitch design system, update the shared `shadcn-svelte` component in `src/lib/components/ui/` so it matches Stitch globally; if a style difference only applies to one specific usage, pass the override via `class` in the local component.
- Never put transition or animation classes (e.g., `transition-*`, `duration-*`, `ease-*`, `animate-*`) inside primitive components in `src/lib/components/ui/`; always write transitions and animations in each consuming component instead.
- Merge Tailwind classes with `cn(...)` from `#lib/utils`.
- Always check Tailwind CSS class suggestions and canonical class names (e.g., Tailwind v4 canonical utilities and design-system tokens) after creating or editing `class` attributes, and auto-apply valid suggestions.
- For nested rounded containers (e.g., an image or panel inside a rounded card), compute the inner radius with `inner_radius = max(0, outer_radius - inset)` so inner corners stay concentric with the outer container.

## Icons & SVGs

- Never embed raw `<svg>` markup directly inside page or feature components.
- Always search `@hugeicons/core-free-icons` first for a matching icon and render it with `<HugeiconsIcon />` from `@hugeicons/svelte`.
- Always use the `class` prop instead of the deprecated `className` prop on `<HugeiconsIcon />`.
- If no matching Hugeicons icon exists (e.g. custom brand logos or illustrations), create a dedicated reusable Svelte component under `src/lib/components/icons/` and import it instead of inlining `<svg>`.

## Accessibility

- Use semantic HTML (`<main>`, `<nav>`, `<header>`, `<section>`, `<button>` for actions, `<a href>` for navigation).
- Ensure interactive controls have accessible labels (`aria-label` for icon-only buttons), visible focus rings, and keyboard support.
- Always apply `cursor-pointer` (and `disabled:cursor-not-allowed` when disabled) to clickable or hover-interactive elements and UI primitives.
