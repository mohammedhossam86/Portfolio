---
name: Mohammed Hossam — Portfolio
description: "The Live Spec Sheet — a high-contrast, evidence-led engineering portfolio"
colors:
  bg-primary: "#09090b"
  bg-alt: "#0d0d10"
  bg-secondary: "#121215"
  bg-tertiary: "#18181b"
  text-primary: "#f4f4f5"
  text-secondary: "#d4d4d8"
  text-muted: "#a1a1aa"
  border: "rgba(39, 39, 42, 0.8)"
  border-hover: "#52525b"
  signal-orange: "#fb923c"
  signal-orange-light: "#fdba74"
  ember: "#c2410c"
  success: "#10b981"
  warning: "#f59e0b"
  error: "#ef4444"
typography:
  display:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.08em"
  micro-mono:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.6875rem"
    fontWeight: 400
    lineHeight: 1
rounded:
  sm: "6px"
  md: "8px"
  lg: "12px"
  xl: "16px"
spacing:
  sm: "0.5rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2rem"
components:
  card-spotlight:
    backgroundColor: "{colors.bg-secondary}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.lg}"
  chip-tech:
    backgroundColor: "{colors.bg-tertiary}"
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.sm}"
    padding: "0.2rem 0.6rem"
  button-cta:
    backgroundColor: "{colors.ember}"
    textColor: "#ffffff"
    rounded: "{rounded.md}"
    padding: "0.375rem 0.75rem"
  button-ghost:
    backgroundColor: "{colors.bg-tertiary}"
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.md}"
    padding: "0.375rem 0.75rem"
  filter-pill-active:
    textColor: "{colors.signal-orange}"
    backgroundColor: "transparent"
    rounded: "{rounded.md}"
---

# Design System: Mohammed Hossam — Portfolio

## Overview

**Creative North Star: "The Live Spec Sheet"**

The site reads as a machine-readable engineering specification that happens to be about a person: indexed sections (`01 / OVERVIEW`), monospace labels, hairline strokes, and one hot channel — Signal Orange — marking the value that matters. The argument is precision, not decoration. Density is allowed; noise is not. Every visual element either encodes state, directs attention, or carries content.

The palette is a four-step near-black zinc ramp with a single accent, and it flips to a warm stone light theme on opt-in (`html.light`). Dark is canonical: it ships as the default, and every contrast choice in the token set is authored against it. Surfaces are flat at rest; they answer the pointer with a border shift and a cursor-tracked spotlight rather than lifting with shadows. Motion is instrumental — slot-rolls, the featured beam, the nav brand scramble — and is always transform-only, never layout-shifting, and always surrendered to `prefers-reduced-motion`.

**Key Characteristics:**
- Single-accent discipline: Signal Orange marks attention; everything else is neutral zinc.
- Spec-sheet labeling: monospace, uppercase, letter-spaced section labels with numeric indices.
- Flat tonal surfaces separated by 1px hairlines, not shadows.
- State-response feedback: hover, focus, and press states are the system's signature interactivity.

## Colors

A near-black zinc neutral stack with one high-contrast orange; the light theme warms the same roles onto stone.

### Primary
- **Signal Orange** (#fb923c dark / #b03a0b light): The system's only accent. Section labels, active states, underlines, icon tint, cursor wordmark. In the light theme it darkens to #b03a0b to hold ≥ 5:1 contrast on white and stone surfaces.
- **Ember** (#c2410c): The solid fill accent — CTA buttons, selection highlight, focused skip-link. The one place the accent carries white text (WCAG AA).

### Neutral
- **Void** (#09090b / #fafaf9): Page background (`--color-bg-primary`).
- **Band** (#0d0d10 / #f4f4f2): Alternating section band background (`--color-bg-alt`).
- **Panel** (#121215 / #ffffff): Card, navbar, and modal surface (`--color-bg-secondary`).
- **Riser** (#18181b / #f5f5f4): Elevated chips and inset controls (`--color-bg-tertiary`).
- **Ink** (#f4f4f5 / #1c1917): Primary text.
- **Slate** (#d4d4d8 / #44403c): Secondary text and chip labels.
- **Ghost** (#a1a1aa / #57534e): Muted text, indices, and metadata; holds ≥ 7:1 on Riser and Panel.
- **Hairline** (rgba(39, 39, 42, 0.8) / #e7e5e4): The default 1px border everywhere.
- **Hairline Hot** (#52525b / #d6d3d1): Border at hover/focus — the "responded" state.

### Named Rules
**The One Voice Rule.** Signal Orange occupies no more than ~10% of any viewport. Its rarity is the point; a second accent is a defect.

**The Dark-Is-Default Rule.** Dark tokens are canonical and authored first. The light theme is an opt-in reskin of the same roles — never a redesign.

**The Hairline Rule.** Structural borders are always 1px solid Hairline (or 1.5px dashed for blueprint/early-stage marks). 2px+ rules appear only as intentional accent marks (section cap rules, active underlines).

## Typography

**Display Font:** Inter (with `ui-sans-serif, system-ui` fallback)
**Body Font:** Inter (same family — the system runs a single sans)
**Label/Mono Font:** JetBrains Mono (with `ui-monospace, SFMono-Regular, Menlo`)

**Character:** Inter is the neutral instrument face — strong, tight-tracked weights for statements, quiet regular for prose. JetBrains Mono is the annotation layer: it carries every label, index, chip, and button, making the interface read as annotated engineering.

### Hierarchy
- **Display** (700, 2.25rem → 3.75rem responsive, line-height 1.1, -0.025em): Hero name only. Kinetic slot-roll treatment permitted here.
- **Headline** (700, 1.5rem → 1.875rem, -0.025em): Section titles, paired always with a section label.
- **Body** (400, 0.875rem → 1rem, line-height 1.5): Descriptions and copy; constrain to ~65ch via `max-w-xl/2xl` wrappers.
- **Label** (600, 0.75rem mono, +0.08em, uppercase): Section labels, nav items, spec-sheet eyebrows. Uppercase is part of the role.
- **Micro-mono** (400, 0.6875rem mono): Tech chips, counts, metadata tags.

### Named Rules
**The Mono-Label Rule.** Anything that names or indexes (section labels, nav, chips, buttons, counts) is JetBrains Mono. Inter is reserved for statements and prose.

**The One-Statement Rule.** Bold (700) Inter appears at most twice per section: the headline and, optionally, one highlighted metric. Bold body text is a defect.

## Layout

Single centered column: `max-w-6xl` (72rem) with 1rem gutters expanding to 1.5rem at `sm:` (640px). Sections stack vertically with alternating bands (`--color-alt`) breaking the monotony instead of using dividers. Breakpoints follow Tailwind: 640 / 768 / 1024 / 1280px. The fixed floating navbar (h-12, pill-shaped, `max-w-6xl` too) leaves 80px of `scroll-padding-top` for anchor targets. On mobile the nav collapses to a bottom-center floating pill and a bottom sheet — the site never ships a top hamburger bar.

Density is deliberately high but ordered: grids of cards, spec tables, and filter strips live inside the same 72rem column, and internal card padding is 1.5rem → 2rem at `sm:`.

## Elevation & Depth

Flat by default. Depth is the four-step tonal ramp (Void → Band → Panel → Riser) plus 1px hairlines; there is no resting shadow on any card or control. Light appears only as state response: hover shifts the border to Hairline Hot and blooms a cursor-tracked spotlight (radial, 420px, ~9% accent) inside spotlight cards; the featured card instead runs a slow 7s conic "beam" border. True box-shadows exist only for transient overlays — the floating navbar (`shadow-sm`), the mobile bottom sheet, and lightbox modals.

### Named Rules
**The Flat-By-Default Rule.** Resting surfaces cast no shadow. Any `shadow-*` on a card is a review flag unless it is a transient overlay.

**The State-Answers Rule.** Every interactive element answers input — border → Hairline Hot, press → `scale(0.97)` via `.tactile-press`, focus-visible → accent stroke. A control that does nothing on hover or focus is unfinished.

## Shapes

Rounded-but-small: 6px for chips, 8px for buttons and nav items, 12px for cards, 16px for modal corners; fully rounded (pill) is reserved for the mobile floating nav pill and small dots. Dashed 1.5px borders in Hairline mark blueprint/early-stage work — a card in dashes is telling the truth "this isn't built yet." The footer inverts the language entirely: zero radius, transparent background, columns split by vertical 1px hairlines — the spec sheet's ruled baseline.

## Components

### Buttons
- **Shape:** 8px radius, mono Label type (0.75rem, 600).
- **Primary (CTA):** Ember fill (#c2410c) with white text, 0.375rem × 0.75rem padding; hovers to a deeper rust (#9a3412). In the light theme the CTA inverts to a light fill — the accent solid stays one of the few constant hues across themes.
- **Ghost:** 1px hairline border on Riser fill, Slate text; border answers to Hairline Hot on hover.
- **Pressed:** `.tactile-press` → `scale(0.97)` over 100ms.
- **Magnetic:** primary controls sit in a `Magnetic` wrapper with subtle cursor attraction (fine pointers only).

### Chips
- **Style:** 6px radius, Riser fill, Slate text, 1px hairline border, micro-mono (0.6875rem). Tech chips and counts only.
- **State:** no hover lift; active filter states move to the Filter Pill below.

### Cards / Containers
- **Corner Style:** 12px radius.
- **Background:** Panel (#121215), 1px Hairline border.
- **Shadow Strategy:** none at rest; `spotlight-card` answers hover with Hairline Hot border + cursor-tracked accent spotlight (220ms fade).
- **Blueprint variant:** 1.5px dashed Hairline border, border suppressed on hover — for unreleased/early-stage entries.
- **Featured variant:** 1px padding wrapper over a rotating conic accent beam, inner card radius 11px.
- **Internal Padding:** 1.5rem → 2rem at `sm:`.

### Navigation
- **Desktop:** floating centered pill bar (12px radius, 1px hairline, 95% opacity surface + blur, `shadow-sm`), mono 0.75rem items, 8px radius hit areas. Active item carries an animated layout pill (spring, 380/32) in Riser. Hides on scroll-down, returns on scroll-up.
- **Brand:** mono 0.75–1rem, scramble-decode on hover (fine pointer, reduced-motion aware).
- **Mobile:** bottom-center floating pill showing the active section name; taps open a spring bottom sheet with numbered section tiles (01…08), quick actions, and socials.
- **Hover/Focus:** text → Ink, border → Hairline Hot; brand link → accent.

### Filter Pill (Journey / Open-Source)
- **Inactive:** transparent, Slate text, no border (GitLab rail) or hairline (Journey).
- **Active:** Signal Orange text, 2px accent underline at opacity 0.7–0.8, tinted 6% accent background + 31% accent-mixed border (Journey), accent-tinted count badge. The active state is always underline-anchored — never a filled pill.

### Signature: Section Label
Mono 0.75rem uppercased label with a numeric index and `/` separator ("`03 / PROJECTS`"), Signal Orange, 12px icon slot. It is the system's recurring eyebrow and the most repeated atom in the UI.

## Do's and Don'ts

### Do:
- **Do** keep the accent to labels, states, and one CTA per view; let the zinc ramp carry the surface.
- **Do** pair every section headline with its indexed mono section label.
- **Do** answer every interactive state: border → Hairline Hot on hover, `scale(0.97)` press, accent stroke on `:focus-visible`.
- **Do** gate pointer-motion effects (spotlight, slot-roll, scramble, beam, magnetic) behind `(hover: hover) and (pointer: fine)` and honor `prefers-reduced-motion`.
- **Do** keep animation transform/opacity-only (GPU-composited) — translate, rotate, scale, never animatable layout properties.

### Don't:
- **Don't** introduce a second accent hue or any gradient fill except the two sanctioned accent gradients (section cap rule, beam rotor).
- **Don't** add resting box-shadows to cards or controls; depth is tonal + hairline.
- **Don't** set section labels, chips, or nav items in Inter or in sentence case — mono + uppercase is the contract.
- **Don't** split the light theme's roles: `html.light` re-derives the same token names, never a parallel token set.
- **Don't** use dashed borders as decoration — dashes mean "blueprint / early-stage" and only for that.

## Sanctioned Off-System Values

The token system is strict, but a small set of values are **deliberately** outside it. These are intentional, reviewed exceptions — a value-matcher scanning for "raw palette / hardcoded hex" findings against them is advisory, not a defect. Do not "fix" them into tokens.

### Brand identity colors
The social/brand marks render in their real brand hues (GitLab orange, LinkedIn blue, LeetCode gold, etc.). These are **data** (a `BRAND_COLORS` table in `BrandSocialLink.tsx`), not UI theme, and are the one place non-zinc, non-accent hues are allowed. The 29 skill-logo brand colors in `data/skills.ts` follow the same principle — each repo/language icon keeps its canonical brand mark.

### Celestial sphere
`CelestialSphere.tsx` (hero) is a single authored illustration, not a themed surface. Its sun/moon gradients use fixed solar/lunar hues independent of `html.light`/`dark` — the illustration *is* the theme signal, so it does not re-derive from `--color-*`.

### Terminal device shell
`TerminalEmulator.tsx` emulates a retro console and intentionally uses an orange/slate "device" palette (screen glow, CRT bezel, amber warning chips) rather than the site's zinc surface system. It is a self-contained widget with its own consistent ramp; mixing in site tokens would break the device illusion.

### Micro type floor
`text-[11px]` (0.6875rem) is the absolute floor for anything readable. Sub-floor micro-markers that are purely decorative (e.g. the `MOST EFFICIENT` table badge) stay intentionally tiny because they are annotations, not reading text — but any string a user *reads* must not sit below 11px.
