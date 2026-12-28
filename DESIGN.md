---
name: "Obsidian Gold Systems"
description: "Dual light and dark architectural design system built for a senior backend engineer portfolio, pairing Figtree typography with Hugeicons and colorful blueprint grid motifs."
---

## Overview

Obsidian Gold Systems is a dual-theme (light and dark) architectural design system crafted for a backend software engineer's portfolio. Dark mode pairs deep warm obsidian surfaces (`#16130B`, never pure black) with luminous gold primary actions (`#F2CA50`) and warm champagne accents (`#DAC58D`). Light mode pairs warm ivory surfaces (`#FFF9EE`) and crisp white hero bands (`#FFFFFF`) with deep bronze-gold primary actions (`#574500`) and warm parchment ink (`#1E1B13`).

## Colors

This system supports both light and dark modes (`darkMode: 'class'`). Dark mode anchors on `#16130B` with `#EAE1D4` ink and `#F2CA50` gold accents; light mode anchors on `#FFF9EE` with `#1E1B13` ink and `#574500` deep gold-bronze accents.

```yaml
colors:
  light:
    primary: "#574500"
    on-primary: "#FFFFFF"
    primary-container: "#735C00"
    on-primary-container: "#F6D676"
    secondary: "#6A5D39"
    on-secondary: "#FFFFFF"
    secondary-container: "#F4E1B3"
    on-secondary-container: "#71633F"
    tertiary: "#254583"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#3F5D9C"
    on-tertiary-container: "#CBD8FF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD5"
    on-error-container: "#930009"
    background: "#FFF9EE"
    on-background: "#1E1B13"
    surface: "#FFF9EE"
    surface-dim: "#E0D9CB"
    surface-bright: "#FFF9EE"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#FAF3E4"
    surface-container: "#F4EDDF"
    surface-container-high: "#EEE8D9"
    surface-container-highest: "#E9E2D4"
    on-surface: "#1E1B13"
    surface-variant: "#ECE2CD"
    on-surface-variant: "#4C4637"
    outline: "#756E5E"
    outline-variant: "#CFC6B2"
    inverse-surface: "#333027"
    inverse-on-surface: "#F7F0E2"
    inverse-primary: "#E3C466"
  dark:
    primary: "#F2CA50"
    on-primary: "#3C2F00"
    primary-container: "#D4AF37"
    on-primary-container: "#554300"
    secondary: "#DAC58D"
    on-secondary: "#3C2F05"
    secondary-container: "#544519"
    on-secondary-container: "#F7E1A6"
    tertiary: "#BFCDFF"
    on-tertiary: "#082B72"
    tertiary-container: "#97B0FF"
    on-tertiary-container: "#254188"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#16130B"
    on-background: "#EAE1D4"
    surface: "#16130B"
    surface-dim: "#16130B"
    surface-bright: "#3D392F"
    surface-container-lowest: "#110E07"
    surface-container-low: "#1F1B13"
    surface-container: "#231F17"
    surface-container-high: "#2D2A21"
    surface-container-highest: "#38342B"
    on-surface: "#EAE1D4"
    surface-variant: "#4D4635"
    on-surface-variant: "#B8B4AC"
    outline: "#949088"
    outline-variant: "#4D4635"
    inverse-surface: "#EAE1D4"
    inverse-on-surface: "#343027"
    inverse-primary: "#735C00"
```

## Typography

Every typographic level across headlines, body copy, labels, and technical metadata uses **Figtree** (weights 400–700) with tabular numerals for dates and metrics. Icons use **Hugeicons** (`hgi-stroke`).

Icons: Hugeicons

```yaml
typography:
  display-lg:
    fontFamily: "Figtree"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 62px
    letterSpacing: -1.5px
  display-lg-mobile:
    fontFamily: "Figtree"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.75px
  headline-lg:
    fontFamily: "Figtree"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 42px
    letterSpacing: -0.75px
  headline-lg-mobile:
    fontFamily: "Figtree"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Figtree"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Figtree"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.15px
  title-md:
    fontFamily: "Figtree"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Figtree"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Figtree"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Figtree"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Figtree"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.25px
  mono-md:
    fontFamily: "Figtree"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Figtree"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

The portfolio uses a **Fixed-Max-Width Grid** (`1200px` container) with generous outer margins and an airy editorial cadence. An 8px base grid (with a 4px micro-step) governs all internal padding and section rhythm. Sections breathe with `64px`–`80px` vertical separation so each featured system architecture stands out without visual clutter. On mobile viewports, multi-column asymmetric grids collapse cleanly to a single column with `20px` horizontal padding.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 48px
```

## Elevation & Depth

Surfaces follow a **Tactile Elevated** strategy: primary cards rest on `surface-container-lowest` (`#FFFFFF`) framed by a subtle `1px` `outline-variant` border and a soft, diffused warm ambient shadow (`0 4px 20px -2px rgba(28, 28, 25, 0.05)`). Interactive project cards lift slightly on hover (`translateY(-2px)`) with a stronger border tint, while secondary metadata strips sit flat on `surface-container-low` without shadows.

## Shapes

The shape language balances technical precision with tactile warmth. Interactive cards and architecture panels use `10px` (`DEFAULT`) corners, buttons and inputs use `8px` (`sm`) corners, and availability badges or stack chips use `full` pill radii (`9999px`) to contrast cleanly against rectangular layout containers.

```yaml
rounded:
  xs: 4px
  sm: 8px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, purposeful, and understated. Hover and focus transitions on buttons, links, and project cards settle within `150ms` so the interface feels responsive and mechanical. No decorative loops or idle animations are used, and all motion honors `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Direct, concrete, and engineering-first. Lead with measurable system outcomes (throughput, p99 latency, uptime, cost reduction) rather than buzzwords.
- **Capitalisation:** Sentence case for headings, buttons, and navigation labels.
- **Action labels:** Verb-led and outcome-specific (e.g., `Read architecture notes`, `Download resume PDF`, `Send inquiry`, `Copy email`).
- **Numbers & metrics:** Always use tabular monospace numerals for latency (`1.8ms p99`), throughput (`42k req/s`), and tenure ranges (`2022–Present`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
