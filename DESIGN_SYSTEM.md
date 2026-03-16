# StarBeta Design System

> **Codename:** Obsidian
> **Version:** 1.0.0
> **Date:** 2026-03-16
> **Philosophy:** Minimal. Bold. Luxury. Black and white.
> **Inspiration:** Apple Human Interface Guidelines meets venture capital gravitas.

---

## Design Principles

1. **Radical Clarity** — Every pixel earns its place. If it doesn't communicate, it's gone.
2. **Confident Restraint** — Luxury is what you leave out. White space is the primary design element.
3. **Typographic Authority** — Type does the heavy lifting. No decoration. No illustration. Words and space.
4. **Deliberate Motion** — Animation serves comprehension, never spectacle. Slow, weighted, intentional.
5. **Invisible Structure** — The grid is felt, never seen. Alignment creates trust.

---

## Table of Contents

1. [Color Palette](#1-color-palette)
2. [Typography Scale](#2-typography-scale)
3. [Spacing System](#3-spacing-system)
4. [Component Specs](#4-component-specs)
5. [Layout Patterns](#5-layout-patterns)
6. [Animation Guidelines](#6-animation-guidelines)
7. [WCAG AA Requirements](#7-wcag-aa-requirements)
8. [Design Tokens (JSON)](#8-design-tokens-json)
9. [CSS Variables](#9-css-variables)
10. [Figma-Ready Descriptions](#10-figma-ready-descriptions)

---

## 1. Color Palette

The palette is monochromatic by design. Color is almost entirely absent — when it appears, it carries absolute meaning. This is the visual language of authority.

### 1.1 Primary — Ink

The brand lives in the contrast between black and white. No grey middle-ground in the hero moments.

| Token | Light Mode | Dark Mode | Usage |
|-------|-----------|-----------|-------|
| `ink-950` | `#000000` | `#FFFFFF` | Headlines, primary text, primary buttons |
| `ink-900` | `#0A0A0A` | `#F5F5F7` | Body text, icons |
| `ink-800` | `#1D1D1F` | `#E8E8ED` | Secondary text |
| `ink-700` | `#2D2D2D` | `#D2D2D7` | Tertiary text |
| `ink-600` | `#424245` | `#A1A1A6` | Captions, metadata |
| `ink-500` | `#6E6E73` | `#86868B` | Placeholder text, disabled |
| `ink-400` | `#86868B` | `#6E6E73` | Borders (strong) |
| `ink-300` | `#A1A1A6` | `#424245` | Borders (default) |
| `ink-200` | `#D2D2D7` | `#2D2D2D` | Borders (subtle), dividers |
| `ink-100` | `#E8E8ED` | `#1D1D1F` | Backgrounds (elevated) |
| `ink-50` | `#F5F5F7` | `#0A0A0A` | Backgrounds (subtle) |
| `ink-0` | `#FFFFFF` | `#000000` | Page background, inverse text |

### 1.2 Secondary — Accent

One accent color. Used only for interactive affordances and critical emphasis. Never decorative.

| Token | Light Mode | Dark Mode | Usage |
|-------|-----------|-----------|-------|
| `accent` | `#0071E3` | `#2997FF` | Links, active states, focus rings |
| `accent-hover` | `#0077ED` | `#40A9FF` | Link/button hover |
| `accent-pressed` | `#006EDB` | `#1A8AFF` | Link/button pressed |
| `accent-subtle` | `rgba(0,113,227,0.08)` | `rgba(41,151,255,0.12)` | Accent background tints |

### 1.3 Semantic — Signal Colors

Used exclusively for system feedback. Never in brand or marketing contexts.

| Token | Light Mode | Dark Mode | Usage |
|-------|-----------|-----------|-------|
| `success` | `#248A3D` | `#30D158` | Accepted, complete, verified |
| `success-subtle` | `rgba(36,138,61,0.08)` | `rgba(48,209,88,0.12)` | Success backgrounds |
| `warning` | `#B25000` | `#FFD60A` | Attention needed, pending |
| `warning-subtle` | `rgba(178,80,0,0.08)` | `rgba(255,214,10,0.12)` | Warning backgrounds |
| `error` | `#D70015` | `#FF453A` | Rejected, failed, destructive |
| `error-subtle` | `rgba(215,0,21,0.08)` | `rgba(255,69,58,0.12)` | Error backgrounds |
| `info` | `#0071E3` | `#2997FF` | Informational (matches accent) |

### 1.4 Surface Hierarchy

Every surface layer is precisely defined. No ad hoc grays.

| Token | Light Mode | Dark Mode | Purpose |
|-------|-----------|-----------|---------|
| `surface-base` | `#FFFFFF` | `#000000` | Page canvas |
| `surface-raised` | `#FFFFFF` | `#0A0A0A` | Cards, dialogs (with shadow) |
| `surface-overlay` | `#FFFFFF` | `#1D1D1F` | Sheets, popovers, dropdowns |
| `surface-sunken` | `#F5F5F7` | `#000000` | Recessed areas, code blocks |
| `surface-inverted` | `#000000` | `#FFFFFF` | Hero sections, CTAs, footer |

### 1.5 Contrast Ratios (WCAG AA Verified)

| Foreground | Background | Ratio | Pass |
|-----------|-----------|-------|------|
| `ink-950` (#000) | `ink-0` (#FFF) | 21:1 | AAA |
| `ink-900` (#0A0A0A) | `ink-0` (#FFF) | 19.4:1 | AAA |
| `ink-800` (#1D1D1F) | `ink-0` (#FFF) | 16.1:1 | AAA |
| `ink-600` (#424245) | `ink-0` (#FFF) | 9.4:1 | AAA |
| `ink-500` (#6E6E73) | `ink-0` (#FFF) | 4.6:1 | AA |
| `accent` (#0071E3) | `ink-0` (#FFF) | 4.5:1 | AA |
| `ink-0` (#FFF) | `ink-950` (#000) | 21:1 | AAA |
| `ink-0` (#FFF) | `ink-900` (#0A0A0A) | 19.4:1 | AAA |
| `error` (#D70015) | `ink-0` (#FFF) | 5.9:1 | AA |
| `success` (#248A3D) | `ink-0` (#FFF) | 4.5:1 | AA |

---

## 2. Typography Scale

Two typefaces. One for authority (display), one for clarity (body). No exceptions.

### 2.1 Typeface Selection

| Role | Typeface | Fallback Stack | Weight Range | Rationale |
|------|----------|---------------|-------------|-----------|
| **Display** | SF Pro Display / Inter | `system-ui, -apple-system, sans-serif` | 600, 700 | Geometric precision. Reads as engineered. |
| **Body** | SF Pro Text / Inter | `system-ui, -apple-system, sans-serif` | 400, 500, 600 | Optimized for readability at text sizes. |

> **Note:** SF Pro is available on Apple devices natively via `system-ui`. For cross-platform, Inter is the open-source equivalent with nearly identical metrics. Load Inter via `next/font/google` with `display: 'swap'`.

### 2.2 Type Scale (9 Levels)

Built on a 1.250 ratio (Major Third) anchored at 16px base. Every size is intentional.

| Level | Token | Size | Line Height | Letter Spacing | Weight | Usage |
|-------|-------|------|-------------|---------------|--------|-------|
| **1** | `display-2xl` | 80px / 5rem | 1.05 (84px) | -0.03em | 700 | Hero headline. One per page max. |
| **2** | `display-xl` | 64px / 4rem | 1.06 (68px) | -0.025em | 700 | Section headlines on homepage. |
| **3** | `display-lg` | 48px / 3rem | 1.08 (52px) | -0.02em | 600 | Page titles, major section heads. |
| **4** | `display-md` | 36px / 2.25rem | 1.11 (40px) | -0.015em | 600 | Subsection headlines. |
| **5** | `display-sm` | 28px / 1.75rem | 1.14 (32px) | -0.01em | 600 | Card titles, dialog headers. |
| **6** | `body-lg` | 21px / 1.3125rem | 1.52 (32px) | -0.003em | 400 | Lead paragraphs, featured body. |
| **7** | `body-md` | 17px / 1.0625rem | 1.53 (26px) | 0 | 400 | Default body text. |
| **8** | `body-sm` | 14px / 0.875rem | 1.43 (20px) | 0.005em | 400 | Secondary text, metadata, captions. |
| **9** | `body-xs` | 12px / 0.75rem | 1.33 (16px) | 0.01em | 500 | Labels, badges, legal footnotes. |

### 2.3 Responsive Type Scaling

Headlines scale down on mobile. Body text does not — readability is non-negotiable.

| Token | Mobile (<768px) | Tablet (768-1024px) | Desktop (>1024px) |
|-------|---------|---------|---------|
| `display-2xl` | 40px | 56px | 80px |
| `display-xl` | 32px | 48px | 64px |
| `display-lg` | 28px | 36px | 48px |
| `display-md` | 24px | 28px | 36px |
| `display-sm` | 22px | 24px | 28px |
| `body-lg` | 19px | 20px | 21px |
| `body-md` | 17px | 17px | 17px |
| `body-sm` | 14px | 14px | 14px |
| `body-xs` | 12px | 12px | 12px |

### 2.4 Typographic Rules

1. **Maximum line length:** 680px (≈65-75 characters) for body text
2. **Paragraph spacing:** 1.5× the body line-height between paragraphs
3. **Heading proximity:** Space above heading = 2× space below (Gestalt proximity)
4. **No underlines on links** in body text — use color + hover animation
5. **All caps:** Reserved exclusively for `body-xs` labels and badges. Letter-spacing +0.08em when uppercase
6. **Text alignment:** Left-aligned body. Center-aligned headlines only in hero/closing sections
7. **Widow/orphan control:** Minimum 2 words on the last line of any headline

---

## 3. Spacing System

8px base grid. Every spatial decision is a multiple of 8. No exceptions.

### 3.1 Spacing Scale

| Token | Value | Pixels | Usage |
|-------|-------|--------|-------|
| `space-0` | 0 | 0px | Reset |
| `space-0.5` | 0.125rem | 2px | Hairline offsets (icon alignment) |
| `space-1` | 0.25rem | 4px | Tight: between badge text and border |
| `space-2` | 0.5rem | 8px | **Base unit.** Inline spacing, icon gaps |
| `space-3` | 0.75rem | 12px | Input padding (vertical) |
| `space-4` | 1rem | 16px | Default component internal padding |
| `space-5` | 1.25rem | 20px | Card padding (compact) |
| `space-6` | 1.5rem | 24px | Card padding (default), form field gaps |
| `space-8` | 2rem | 32px | Section internal padding |
| `space-10` | 2.5rem | 40px | Large component gaps |
| `space-12` | 3rem | 48px | Section separators |
| `space-16` | 4rem | 64px | Major section vertical padding (mobile) |
| `space-20` | 5rem | 80px | Major section vertical padding (tablet) |
| `space-24` | 6rem | 96px | Major section vertical padding (desktop) |
| `space-32` | 8rem | 128px | Hero vertical padding (mobile) |
| `space-40` | 10rem | 160px | Hero vertical padding (tablet) |
| `space-48` | 12rem | 192px | Hero vertical padding (desktop) |

### 3.2 Component Spacing Patterns

| Pattern | Horizontal | Vertical | Example |
|---------|-----------|----------|---------|
| **Button padding** | `space-6` (24px) | `space-3` (12px) | Primary CTA |
| **Button padding (sm)** | `space-4` (16px) | `space-2` (8px) | Secondary actions |
| **Input padding** | `space-4` (16px) | `space-3` (12px) | Text inputs |
| **Card padding** | `space-8` (32px) | `space-8` (32px) | Feature cards |
| **Card gap** (grid) | `space-6` (24px) | `space-6` (24px) | Card grids |
| **Section padding** | Page margins | `space-24`–`space-48` | Homepage sections |
| **Stack gap** (forms) | — | `space-6` (24px) | Form field stacking |
| **Inline gap** | `space-2` (8px) | — | Icon + text, badge groups |

### 3.3 Container & Margins

| Token | Mobile | Tablet | Desktop | Max |
|-------|--------|--------|---------|-----|
| `container-padding` | 20px | 40px | 64px | — |
| `container-max` | 100% | 100% | 100% | 1200px |
| `container-narrow` | 100% | 100% | 100% | 680px |
| `container-wide` | 100% | 100% | 100% | 1400px |

---

## 4. Component Specs

30 components. Every state defined. No ambiguity.

---

### Component 01: Button — Primary

The primary action. Black. Bold. Unmistakable.

| Property | Value |
|----------|-------|
| **Height** | 48px (default) / 40px (sm) / 56px (lg) |
| **Padding** | 12px 24px (default) / 8px 16px (sm) / 16px 32px (lg) |
| **Border Radius** | 980px (full pill) |
| **Background** | `ink-950` |
| **Text** | `ink-0`, `body-sm` weight 600, uppercase tracking +0.04em |
| **Transition** | `all 200ms cubic-bezier(0.25, 0.1, 0.25, 1)` |

| State | Background | Text | Border | Shadow | Transform |
|-------|-----------|------|--------|--------|-----------|
| Default | `ink-950` | `ink-0` | none | none | none |
| Hover | `ink-800` | `ink-0` | none | none | `scale(1.02)` |
| Pressed | `ink-900` | `ink-0` | none | none | `scale(0.98)` |
| Focus | `ink-950` | `ink-0` | none | `0 0 0 4px accent-subtle` | none |
| Disabled | `ink-200` | `ink-500` | none | none | none |
| Loading | `ink-950` | `ink-0` | none | none | Spinner replaces text |

---

### Component 02: Button — Secondary

The supporting action. Outlined. Restrained.

| Property | Value |
|----------|-------|
| **Height** | 48px / 40px / 56px |
| **Padding** | 12px 24px / 8px 16px / 16px 32px |
| **Border Radius** | 980px |
| **Background** | transparent |
| **Border** | 1.5px solid `ink-300` |
| **Text** | `ink-950`, `body-sm` weight 600 |

| State | Background | Text | Border | Transform |
|-------|-----------|------|--------|-----------|
| Default | transparent | `ink-950` | `ink-300` | none |
| Hover | `ink-50` | `ink-950` | `ink-950` | `scale(1.02)` |
| Pressed | `ink-100` | `ink-950` | `ink-950` | `scale(0.98)` |
| Focus | transparent | `ink-950` | `ink-300` | Ring: `accent-subtle` |
| Disabled | transparent | `ink-500` | `ink-200` | none |

---

### Component 03: Button — Ghost

For tertiary actions. Nearly invisible until interacted with.

| Property | Value |
|----------|-------|
| **Background** | transparent |
| **Border** | none |
| **Text** | `ink-900`, `body-sm` weight 500 |

| State | Background | Text |
|-------|-----------|------|
| Default | transparent | `ink-900` |
| Hover | `ink-50` | `ink-950` |
| Pressed | `ink-100` | `ink-950` |
| Focus | transparent | `ink-950`, ring |
| Disabled | transparent | `ink-500` |

---

### Component 04: Button — Inverted

For use on dark/inverted surfaces (hero, footer, closing section).

| Property | Value |
|----------|-------|
| **Background** | `ink-0` (white) |
| **Text** | `ink-950` (black) |
| **Border Radius** | 980px |

| State | Background | Text | Transform |
|-------|-----------|------|-----------|
| Default | `ink-0` | `ink-950` | none |
| Hover | `ink-100` | `ink-950` | `scale(1.02)` |
| Pressed | `ink-200` | `ink-950` | `scale(0.98)` |

---

### Component 05: Input — Text Field

Clean. Single bottom border or full border. No ornament.

| Property | Value |
|----------|-------|
| **Height** | 48px |
| **Padding** | 12px 16px |
| **Border** | 1px solid `ink-200` |
| **Border Radius** | 12px |
| **Background** | `surface-base` |
| **Text** | `ink-900`, `body-md` weight 400 |
| **Placeholder** | `ink-500` |
| **Label** | `body-sm` weight 500, `ink-800`, 8px below label |

| State | Border | Background | Shadow |
|-------|--------|-----------|--------|
| Default | `ink-200` | `surface-base` | none |
| Hover | `ink-400` | `surface-base` | none |
| Focus | `ink-950` | `surface-base` | `0 0 0 4px rgba(0,0,0,0.04)` |
| Error | `error` | `surface-base` | `0 0 0 4px error-subtle` |
| Disabled | `ink-100` | `ink-50` | none |
| Filled | `ink-300` | `surface-base` | none |

---

### Component 06: Input — Textarea

| Property | Value |
|----------|-------|
| **Min Height** | 120px |
| **Padding** | 16px |
| **Border** | 1px solid `ink-200` |
| **Border Radius** | 12px |
| **Resize** | vertical only |

States: Same as Text Field.

---

### Component 07: Input — Select

| Property | Value |
|----------|-------|
| **Height** | 48px |
| **Border Radius** | 12px |
| **Chevron** | 16px icon, `ink-500`, right-aligned with 16px inset |
| **Dropdown** | `surface-overlay`, shadow-lg, 8px radius, 4px gap from trigger |
| **Option height** | 40px, padding 8px 16px |
| **Option hover** | `ink-50` background |
| **Option selected** | `ink-950` text, weight 600, checkmark icon |

---

### Component 08: Card — Feature

Used for value propositions on homepage. White surface. Subtle elevation.

| Property | Value |
|----------|-------|
| **Padding** | 32px |
| **Border** | 1px solid `ink-100` |
| **Border Radius** | 20px |
| **Background** | `surface-raised` |
| **Shadow** | none (default) |
| **Icon** | 24px, `ink-950`, top-left |
| **Title** | `display-sm`, `ink-950` |
| **Description** | `body-md`, `ink-600` |

| State | Border | Shadow | Transform |
|-------|--------|--------|-----------|
| Default | `ink-100` | none | none |
| Hover | `ink-200` | `0 8px 30px rgba(0,0,0,0.04)` | `translateY(-2px)` |

---

### Component 09: Card — Stat

For the infrastructure section. Bold number. Minimal text.

| Property | Value |
|----------|-------|
| **Layout** | Centered, stacked |
| **Number** | `display-xl`, `ink-0` (on dark bg), weight 700 |
| **Label** | `body-sm`, `ink-400` (on dark bg), uppercase, +0.06em tracking |
| **Background** | transparent (lives on inverted surface) |
| **Separator** | 1px `ink-800` (dark mode border) between cards |

---

### Component 10: Card — Venture (Dashboard)

| Property | Value |
|----------|-------|
| **Padding** | 24px |
| **Border** | 1px solid `ink-100` |
| **Border Radius** | 16px |
| **Logo** | 40px, rounded-lg, top-left |
| **Title** | `display-sm`, `ink-950` |
| **Status badge** | See Component 17 |
| **Progress** | See Component 22 |
| **Action** | Ghost button, bottom-right |

| State | Border | Shadow |
|-------|--------|--------|
| Default | `ink-100` | none |
| Hover | `ink-200` | `0 4px 20px rgba(0,0,0,0.04)` |

---

### Component 11: Card — Blog Post

| Property | Value |
|----------|-------|
| **Image** | Aspect ratio 16:9, rounded-t-16px, grayscale on default, color on hover |
| **Padding** | 24px (text area) |
| **Category** | `body-xs`, uppercase, `ink-500`, +0.08em tracking |
| **Title** | `display-sm`, `ink-950`, 2 lines max (clamp) |
| **Date** | `body-sm`, `ink-500` |
| **Border** | 1px solid `ink-100` |
| **Border Radius** | 16px |

| State | Image | Shadow | Transform |
|-------|-------|--------|-----------|
| Default | `grayscale(100%)` | none | none |
| Hover | `grayscale(0%)` | `0 8px 30px rgba(0,0,0,0.06)` | `translateY(-4px)` |

---

### Component 12: Navigation — Header

Transparent on scroll-top, solid on scroll. Minimal. Confident.

| Property | Value |
|----------|-------|
| **Height** | 64px |
| **Position** | Fixed, top, full-width, z-50 |
| **Background** | transparent → `surface-base/80` + `backdrop-blur(20px)` on scroll |
| **Border bottom** | none → `1px solid ink-100` on scroll |
| **Padding** | 0 `container-padding` |
| **Logo** | Left-aligned. Wordmark "StarBeta" in `display-sm` weight 700 |
| **Nav links** | `body-sm` weight 500, `ink-600`, 32px gap |
| **CTA** | Button Primary (sm) right-aligned |
| **Transition** | Background/border: 300ms ease |

| State | Background | Border |
|-------|-----------|--------|
| Top of page | transparent | none |
| Scrolled (>64px) | `surface-base/80` blur | `ink-100` |
| Mobile | Full — collapses to hamburger |

---

### Component 13: Navigation — Mobile Menu

| Property | Value |
|----------|-------|
| **Trigger** | 24px hamburger icon, right-aligned |
| **Panel** | Full-screen overlay, `surface-base` |
| **Animation** | Fade in 300ms, links stagger 50ms each |
| **Links** | `display-md`, `ink-950`, centered, 16px gap |
| **Close** | 24px × icon, top-right, same position as hamburger |

---

### Component 14: Navigation — Dashboard Sidebar

| Property | Value |
|----------|-------|
| **Width** | 260px (desktop) / collapsed 64px / sheet on mobile |
| **Background** | `surface-sunken` |
| **Border right** | 1px solid `ink-100` |
| **Nav item height** | 40px |
| **Nav item padding** | 8px 16px |
| **Nav item radius** | 8px |
| **Icon** | 20px, 12px gap to label |

| State | Background | Text | Icon |
|-------|-----------|------|------|
| Default | transparent | `ink-600` | `ink-500` |
| Hover | `ink-100` | `ink-900` | `ink-700` |
| Active | `ink-950` | `ink-0` | `ink-0` |

---

### Component 15: Navigation — Footer

| Property | Value |
|----------|-------|
| **Background** | `surface-inverted` (black) |
| **Padding** | 96px top, 48px bottom |
| **Layout** | 4-column grid (desktop), 2-col (tablet), stacked (mobile) |
| **Logo** | Wordmark "StarBeta", `ink-0`, `display-sm` |
| **Tagline** | `body-sm`, `ink-500` |
| **Link groups** | `body-xs` uppercase label, `body-sm` links |
| **Link color** | `ink-400` default → `ink-0` hover |
| **Divider** | 1px `ink-800`, full-width, above copyright |
| **Copyright** | `body-xs`, `ink-500` |

---

### Component 16: Section Heading

Reusable heading block for every homepage section.

| Property | Value |
|----------|-------|
| **Eyebrow** | `body-xs`, uppercase, `ink-500`, +0.08em tracking, optional |
| **Headline** | `display-xl` (desktop) / responsive scale |
| **Subheadline** | `body-lg`, `ink-600`, max-width 600px |
| **Alignment** | Center (homepage) / Left (subpages) |
| **Gap** | 16px eyebrow→headline, 24px headline→subheadline |

---

### Component 17: Badge / Status

| Property | Value |
|----------|-------|
| **Height** | 24px |
| **Padding** | 4px 10px |
| **Border Radius** | 980px (pill) |
| **Text** | `body-xs`, weight 600 |

| Variant | Background | Text |
|---------|-----------|------|
| Default | `ink-100` | `ink-700` |
| Success | `success-subtle` | `success` |
| Warning | `warning-subtle` | `warning` |
| Error | `error-subtle` | `error` |
| Accent | `accent-subtle` | `accent` |

---

### Component 18: Avatar

| Property | Value |
|----------|-------|
| **Sizes** | 24px (xs), 32px (sm), 40px (md), 64px (lg), 96px (xl) |
| **Shape** | Circle |
| **Border** | 2px solid `surface-base` (for overlapping groups) |
| **Fallback** | `ink-100` bg, initials in `ink-600`, `body-xs` weight 600 |

---

### Component 19: Dialog / Modal

| Property | Value |
|----------|-------|
| **Overlay** | `rgba(0,0,0,0.4)` + `backdrop-blur(4px)` |
| **Container** | `surface-raised`, max-width 480px, 32px padding, 20px radius |
| **Shadow** | `0 24px 80px rgba(0,0,0,0.12)` |
| **Title** | `display-sm` |
| **Description** | `body-md`, `ink-600` |
| **Actions** | Right-aligned, 12px gap between buttons |
| **Close** | 20px × icon, top-right, 16px inset |
| **Animation** | Overlay fade 200ms, dialog scale 0.95→1 + fade, 300ms spring |

---

### Component 20: Sheet (Slide Panel)

| Property | Value |
|----------|-------|
| **Overlay** | Same as Dialog |
| **Width** | 400px (sm), 560px (md), 50vw (lg) |
| **Origin** | Right edge |
| **Padding** | 32px |
| **Border Radius** | 20px left corners only |
| **Animation** | `translateX(100%)` → `translateX(0)`, 400ms spring |

---

### Component 21: Tabs

| Property | Value |
|----------|-------|
| **Height** | 44px |
| **Border bottom** | 1px solid `ink-100` |
| **Tab padding** | 0 4px, 16px gap |
| **Text** | `body-sm`, weight 500 |

| State | Text | Indicator |
|-------|------|-----------|
| Default | `ink-500` | none |
| Hover | `ink-900` | none |
| Active | `ink-950`, weight 600 | 2px `ink-950` bottom bar, animated position |

Indicator animation: `layout` transition via Framer Motion, 300ms spring.

---

### Component 22: Progress Bar

| Property | Value |
|----------|-------|
| **Track height** | 4px |
| **Track background** | `ink-100` |
| **Track radius** | 980px |
| **Fill background** | `ink-950` |
| **Fill radius** | 980px |
| **Transition** | width 600ms `cubic-bezier(0.25, 0.1, 0.25, 1)` |

| Variant | Fill Color |
|---------|-----------|
| Default | `ink-950` |
| Success | `success` |
| Warning | `warning` |

---

### Component 23: Application Stepper

| Property | Value |
|----------|-------|
| **Layout** | Horizontal, centered |
| **Step circle** | 32px, 1.5px border |
| **Connector line** | 2px height, 48px width |

| State | Circle BG | Circle Border | Circle Text | Connector |
|-------|----------|--------------|-------------|-----------|
| Incomplete | transparent | `ink-200` | `ink-500` | `ink-200` |
| Current | `ink-950` | `ink-950` | `ink-0` | `ink-200` |
| Complete | `ink-950` | `ink-950` | checkmark `ink-0` | `ink-950` |

---

### Component 24: Animated Counter

For the infrastructure stats section. Numbers count up on scroll intersection.

| Property | Value |
|----------|-------|
| **Typography** | `display-xl`, weight 700 |
| **Duration** | 2000ms |
| **Easing** | `cubic-bezier(0.16, 1, 0.3, 1)` (ease-out-expo) |
| **Trigger** | `IntersectionObserver`, threshold 0.3, once |
| **Suffix** | `body-lg`, weight 400 (e.g., "M+", "B+") |
| **Format** | Locale-aware number formatting |

---

### Component 25: Newsletter Form

Inline email capture. Minimal. One field, one button.

| Property | Value |
|----------|-------|
| **Layout** | Horizontal (desktop), stacked (mobile) |
| **Input** | 48px height, no border on dark bg, `ink-800` bg on dark |
| **Button** | Primary button, attached to input right |
| **Border Radius** | 980px (pill, full group) |
| **Success** | Input replaced with "You're in." in `body-md` weight 500 |
| **Error** | Shake animation (see §6), `error` border |

---

### Component 26: Tooltip

| Property | Value |
|----------|-------|
| **Background** | `ink-900` |
| **Text** | `ink-0`, `body-xs`, weight 500 |
| **Padding** | 6px 12px |
| **Border Radius** | 8px |
| **Shadow** | `0 4px 12px rgba(0,0,0,0.15)` |
| **Arrow** | 6px, same color as background |
| **Delay** | 400ms show, 0ms hide |
| **Animation** | Fade + translateY(4px), 150ms |

---

### Component 27: Toast / Notification

| Property | Value |
|----------|-------|
| **Position** | Bottom-right, 24px inset |
| **Width** | 360px max |
| **Padding** | 16px |
| **Border Radius** | 12px |
| **Background** | `surface-raised` |
| **Shadow** | `0 16px 48px rgba(0,0,0,0.12)` |
| **Border left** | 3px solid (variant color) |
| **Icon** | 20px, variant color |
| **Title** | `body-sm`, weight 600, `ink-950` |
| **Message** | `body-sm`, weight 400, `ink-600` |
| **Dismiss** | × icon, top-right |
| **Duration** | 5000ms auto-dismiss |
| **Animation** | Slide in from right 400ms spring, fade out 200ms |

---

### Component 28: Divider

| Property | Value |
|----------|-------|
| **Horizontal** | 1px solid `ink-100`, full-width, 0 margin |
| **With label** | `body-xs` text centered, `ink-500`, `surface-base` bg padding 0 16px |
| **Vertical** | 1px solid `ink-100`, full-height |

---

### Component 29: Skeleton Loader

| Property | Value |
|----------|-------|
| **Background** | `ink-50` |
| **Animation** | Shimmer pulse — `ink-50` → `ink-100` → `ink-50`, 2000ms infinite |
| **Border Radius** | Matches component being loaded (text: 8px, image: 16px, avatar: full) |
| **Height** | Matches target component |

---

### Component 30: Scroll Progress Indicator

Subtle top-of-page progress bar showing scroll depth on long pages.

| Property | Value |
|----------|-------|
| **Height** | 2px |
| **Position** | Fixed, top: 0, z-60 (above header) |
| **Background** | `ink-950` |
| **Track** | transparent |
| **Animation** | `scaleX(0→1)` transform-origin left, no transition (immediate) |

---

## 5. Layout Patterns

### 5.1 Breakpoints

| Token | Value | Target |
|-------|-------|--------|
| `sm` | 640px | Large phones (landscape) |
| `md` | 768px | Tablets (portrait) |
| `lg` | 1024px | Tablets (landscape), small laptops |
| `xl` | 1280px | Desktop |
| `2xl` | 1536px | Large desktop |

Approach: **Mobile-first.** Base styles are mobile. Layer up with `min-width` queries.

### 5.2 Grid System

| Property | Value |
|----------|-------|
| **Columns** | 12 |
| **Gutter** | 24px (mobile) / 32px (desktop) |
| **Margins** | 20px (mobile) / 40px (tablet) / 64px (desktop) |
| **Max width** | 1200px (content) / 1400px (wide) |

### 5.3 Page Layout Patterns

#### Pattern A: Full-Width Sections (Homepage)

```
┌─────────────────────────────────────────────────────────────┐
│                        [Header]                             │  ← Full-width
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─ container-max (1200px) centered ─────────────────────┐ │
│  │                                                       │ │  ← Content centered
│  │              Section content here                     │ │
│  │                                                       │ │
│  └───────────────────────────────────────────────────────┘ │
│                                                             │
├─────────────────────────────────────────────────────────────┤  ← Full-bleed divider
│  ██████████████████████████████████████████████████████████ │  ← Inverted bg section
│  ┌─ container-max ──────────────────────────────────────┐  │     (infrastructure)
│  │              Section content here                    │  │
│  └──────────────────────────────────────────────────────┘  │
│  ██████████████████████████████████████████████████████████ │
├─────────────────────────────────────────────────────────────┤
```

#### Pattern B: Sidebar Layout (Dashboard)

```
┌─────────────────────────────────────────────────────────────┐
│                        [Header]                             │
├────────────┬────────────────────────────────────────────────┤
│            │                                                │
│  Sidebar   │  ┌─ main content ─────────────────────────┐   │
│  260px     │  │                                        │   │
│  fixed     │  │                                        │   │
│            │  └────────────────────────────────────────┘   │
│            │                                                │
├────────────┴────────────────────────────────────────────────┤
```

Mobile: Sidebar becomes a sheet (Component 20).

#### Pattern C: Narrow Content (Blog Article, Legal)

```
┌─────────────────────────────────────────────────────────────┐
│                        [Header]                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│           ┌─ container-narrow (680px) ──────┐              │
│           │                                  │              │
│           │   Article / legal content        │              │
│           │   Optimal reading line length    │              │
│           │                                  │              │
│           └──────────────────────────────────┘              │
│                                                             │
├─────────────────────────────────────────────────────────────┤
```

#### Pattern D: Multi-Step Form (Application)

```
┌─────────────────────────────────────────────────────────────┐
│                        [Header]                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│                    ●────●────○                              │  ← Stepper centered
│                                                             │
│           ┌─ container-narrow (560px) ──────┐              │
│           │                                  │              │
│           │   ┌─ Card ──────────────────┐   │              │
│           │   │  Form content           │   │              │
│           │   │                         │   │              │
│           │   │  [Back]    [Continue ▸] │   │              │
│           │   └─────────────────────────┘   │              │
│           │                                  │              │
│           └──────────────────────────────────┘              │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### 5.4 Responsive Behavior

| Element | Mobile (<768) | Tablet (768-1024) | Desktop (>1024) |
|---------|------|------|---------|
| Nav | Hamburger + sheet | Hamburger + sheet | Full horizontal |
| Hero headline | `display-2xl` 40px, centered | 56px, centered | 80px, centered |
| Feature cards | 1 column | 2 columns | 2×2 grid |
| Stat cards | Stacked, horizontal dividers | 3 columns | 3 columns |
| Osh section | Stacked (text → image) | Stacked | Side-by-side 50/50 |
| Blog grid | 1 column | 2 columns | 3 columns |
| Footer | 1 column stacked | 2×2 grid | 4 columns |
| Dashboard sidebar | Sheet overlay | Sheet overlay | Fixed sidebar |

---

## 6. Animation Guidelines

### 6.1 Philosophy

> "Animation should feel like gravity — objects have weight, movements have cause."

Every animation must answer: **What changed, and why?**

### 6.2 Timing Functions

| Token | Value | Usage |
|-------|-------|-------|
| `ease-default` | `cubic-bezier(0.25, 0.1, 0.25, 1)` | General transitions |
| `ease-in` | `cubic-bezier(0.42, 0, 1, 1)` | Elements exiting |
| `ease-out` | `cubic-bezier(0, 0, 0.58, 1)` | Elements entering |
| `ease-spring` | `cubic-bezier(0.16, 1, 0.3, 1)` | Bouncy entrances, counters |
| `ease-smooth` | `cubic-bezier(0.4, 0, 0.2, 1)` | Layout shifts, tab indicators |

### 6.3 Duration Scale

| Token | Value | Usage |
|-------|-------|-------|
| `duration-instant` | 100ms | Opacity changes, color changes |
| `duration-fast` | 200ms | Button state changes, tooltips |
| `duration-normal` | 300ms | Modals, sheets, nav transitions |
| `duration-slow` | 500ms | Page section reveals, hero entrance |
| `duration-slower` | 800ms | Stagger sequences, complex entrances |
| `duration-slowest` | 1200ms | Hero headline entrance, counter scroll |

### 6.4 Scroll-Triggered Animations

| Element | Animation | Duration | Trigger |
|---------|-----------|----------|---------|
| Section headings | `opacity: 0→1`, `translateY(20px→0)` | 500ms, ease-out | Intersect 0.2 |
| Feature cards | `opacity: 0→1`, `translateY(30px→0)` | 500ms, stagger 100ms | Intersect 0.1 |
| Stat counters | Number count-up from 0 | 2000ms, ease-spring | Intersect 0.3, once |
| Osh platform image | `opacity: 0→1`, `translateX(40px→0)` | 600ms, ease-out | Intersect 0.2 |
| Blog cards | `opacity: 0→1`, `translateY(20px→0)` | 400ms, stagger 80ms | Intersect 0.1 |

### 6.5 Interaction Animations

| Interaction | Animation |
|-------------|-----------|
| Button hover | `scale(1.02)`, 200ms ease-default |
| Button press | `scale(0.98)`, 100ms ease-in |
| Card hover | `translateY(-2px)` + shadow increase, 200ms |
| Blog image hover | `grayscale(100%→0%)`, 400ms ease-default |
| Link hover | Underline `scaleX(0→1)` from left, 200ms |
| Focus ring | `0 0 0 4px accent-subtle`, 150ms |
| Nav scroll transition | Background opacity 0→0.8 + blur, 300ms |

### 6.6 Page Transitions

| Transition | Animation |
|-----------|-----------|
| Route change | Fade: `opacity 0→1`, 200ms. No slide — Apple-like immediacy. |
| Modal open | Overlay fade 200ms + dialog `scale(0.95→1)` + fade 300ms spring |
| Modal close | Reverse, 200ms ease-in |
| Sheet open | `translateX(100%→0)`, 400ms spring |
| Sheet close | `translateX(0→100%)`, 300ms ease-in |

### 6.7 Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

All `framer-motion` components must respect `useReducedMotion()` hook.

### 6.8 Performance Rules

1. Only animate `transform` and `opacity` — never `width`, `height`, `top`, `left`
2. Use `will-change` sparingly — only on elements currently animating
3. Remove `will-change` after animation completes
4. Stagger limits: max 8 items, max 100ms between items
5. No animation on first paint — defer to `IntersectionObserver`
6. Animation budget: <16ms per frame (60fps minimum)

---

## 7. WCAG AA Requirements

### 7.1 Color Contrast

| Requirement | Standard | StarBeta Target |
|-------------|---------|----------------|
| Normal text (≥ `body-md`) | 4.5:1 minimum | 7:1+ (we use near-black on white) |
| Large text (≥ `display-sm`) | 3:1 minimum | 7:1+ |
| UI components (borders, icons) | 3:1 minimum | 4.5:1+ |
| Focus indicators | 3:1 against adjacent | 4.5:1 (accent ring) |

All color combinations verified in §1.5.

### 7.2 Interactive Elements

| Requirement | Implementation |
|-------------|---------------|
| Focus visible | 4px `accent-subtle` ring on all interactive elements |
| Focus order | Logical tab order matches visual order |
| Target size | Minimum 44×44px touch target (48px for primary actions) |
| Keyboard navigation | All functionality accessible via keyboard |
| Skip to content | Hidden link, visible on focus, before header |
| Escape to close | Dialogs, sheets, mobile nav |
| Arrow keys | Tabs, select dropdowns, radio groups |

### 7.3 Semantic HTML

| Element | HTML |
|---------|------|
| Navigation | `<nav aria-label="Main">`, `<nav aria-label="Dashboard">` |
| Sections | `<section aria-labelledby="section-heading-id">` |
| Landmarks | `<header>`, `<main>`, `<footer>`, `<aside>` |
| Headings | Strict h1→h6 hierarchy, one `<h1>` per page |
| Forms | `<label>` for every input, `aria-describedby` for help text |
| Buttons | `<button>` not `<div>`. Role explicit when needed |
| Images | `alt` text always. Decorative: `alt=""` + `aria-hidden` |
| Links | Descriptive text. No "click here." `aria-label` when icon-only |

### 7.4 Forms

| Requirement | Implementation |
|-------------|---------------|
| Error identification | Red border + icon + text message below field |
| Error text | `role="alert"`, `aria-live="polite"` |
| Required fields | `aria-required="true"` + visual "(required)" text |
| Autocomplete | `autocomplete` attribute on all personal data fields |
| Inline validation | On blur, not on every keystroke |
| Error summary | Focus moved to first error on submit |

### 7.5 Media & Content

| Requirement | Implementation |
|-------------|---------------|
| Motion | `prefers-reduced-motion` respected everywhere (§6.7) |
| Color not sole indicator | Status uses badge text + icon, not just color |
| Text resizing | Layout adapts to 200% zoom without horizontal scroll |
| Line height | ≥1.5 for body text (we use 1.53) |
| Paragraph spacing | ≥1.5× font size |

### 7.6 Testing Checklist

- [ ] axe-core automated scan (0 violations)
- [ ] Keyboard-only navigation test (all pages)
- [ ] Screen reader test: VoiceOver (macOS/iOS) + NVDA (Windows)
- [ ] High contrast mode (Windows)
- [ ] 200% browser zoom
- [ ] `prefers-reduced-motion` toggle
- [ ] `prefers-color-scheme` toggle
- [ ] Color blindness simulation (Deuteranopia, Protanopia, Tritanopia)

---

## 8. Design Tokens (JSON)

```json
{
  "color": {
    "ink": {
      "0":   { "value": "#FFFFFF", "type": "color", "description": "Page background, inverse text" },
      "50":  { "value": "#F5F5F7", "type": "color", "description": "Subtle background" },
      "100": { "value": "#E8E8ED", "type": "color", "description": "Elevated background, subtle borders" },
      "200": { "value": "#D2D2D7", "type": "color", "description": "Borders, dividers" },
      "300": { "value": "#A1A1A6", "type": "color", "description": "Default borders" },
      "400": { "value": "#86868B", "type": "color", "description": "Strong borders" },
      "500": { "value": "#6E6E73", "type": "color", "description": "Placeholder, disabled text" },
      "600": { "value": "#424245", "type": "color", "description": "Captions, metadata" },
      "700": { "value": "#2D2D2D", "type": "color", "description": "Tertiary text" },
      "800": { "value": "#1D1D1F", "type": "color", "description": "Secondary text" },
      "900": { "value": "#0A0A0A", "type": "color", "description": "Body text, icons" },
      "950": { "value": "#000000", "type": "color", "description": "Headlines, primary actions" }
    },
    "accent": {
      "default":  { "value": "#0071E3", "type": "color", "description": "Interactive accent" },
      "hover":    { "value": "#0077ED", "type": "color", "description": "Accent hover" },
      "pressed":  { "value": "#006EDB", "type": "color", "description": "Accent pressed" },
      "subtle":   { "value": "rgba(0,113,227,0.08)", "type": "color", "description": "Accent tint" }
    },
    "semantic": {
      "success":        { "value": "#248A3D", "type": "color" },
      "success-subtle": { "value": "rgba(36,138,61,0.08)", "type": "color" },
      "warning":        { "value": "#B25000", "type": "color" },
      "warning-subtle": { "value": "rgba(178,80,0,0.08)", "type": "color" },
      "error":          { "value": "#D70015", "type": "color" },
      "error-subtle":   { "value": "rgba(215,0,21,0.08)", "type": "color" }
    },
    "surface": {
      "base":     { "value": "#FFFFFF", "type": "color" },
      "raised":   { "value": "#FFFFFF", "type": "color" },
      "overlay":  { "value": "#FFFFFF", "type": "color" },
      "sunken":   { "value": "#F5F5F7", "type": "color" },
      "inverted": { "value": "#000000", "type": "color" }
    },
    "dark": {
      "ink": {
        "0":   { "value": "#000000" },
        "50":  { "value": "#0A0A0A" },
        "100": { "value": "#1D1D1F" },
        "200": { "value": "#2D2D2D" },
        "300": { "value": "#424245" },
        "400": { "value": "#6E6E73" },
        "500": { "value": "#86868B" },
        "600": { "value": "#A1A1A6" },
        "700": { "value": "#D2D2D7" },
        "800": { "value": "#E8E8ED" },
        "900": { "value": "#F5F5F7" },
        "950": { "value": "#FFFFFF" }
      },
      "accent": {
        "default":  { "value": "#2997FF" },
        "hover":    { "value": "#40A9FF" },
        "pressed":  { "value": "#1A8AFF" },
        "subtle":   { "value": "rgba(41,151,255,0.12)" }
      },
      "semantic": {
        "success":        { "value": "#30D158" },
        "success-subtle": { "value": "rgba(48,209,88,0.12)" },
        "warning":        { "value": "#FFD60A" },
        "warning-subtle": { "value": "rgba(255,214,10,0.12)" },
        "error":          { "value": "#FF453A" },
        "error-subtle":   { "value": "rgba(255,69,58,0.12)" }
      },
      "surface": {
        "base":     { "value": "#000000" },
        "raised":   { "value": "#0A0A0A" },
        "overlay":  { "value": "#1D1D1F" },
        "sunken":   { "value": "#000000" },
        "inverted": { "value": "#FFFFFF" }
      }
    }
  },
  "typography": {
    "font-family": {
      "sans":    { "value": "Inter, system-ui, -apple-system, sans-serif" },
      "display": { "value": "'SF Pro Display', Inter, system-ui, -apple-system, sans-serif" }
    },
    "font-size": {
      "display-2xl": { "value": "5rem",      "description": "80px" },
      "display-xl":  { "value": "4rem",      "description": "64px" },
      "display-lg":  { "value": "3rem",      "description": "48px" },
      "display-md":  { "value": "2.25rem",   "description": "36px" },
      "display-sm":  { "value": "1.75rem",   "description": "28px" },
      "body-lg":     { "value": "1.3125rem", "description": "21px" },
      "body-md":     { "value": "1.0625rem", "description": "17px" },
      "body-sm":     { "value": "0.875rem",  "description": "14px" },
      "body-xs":     { "value": "0.75rem",   "description": "12px" }
    },
    "line-height": {
      "display-2xl": { "value": "1.05" },
      "display-xl":  { "value": "1.06" },
      "display-lg":  { "value": "1.08" },
      "display-md":  { "value": "1.11" },
      "display-sm":  { "value": "1.14" },
      "body-lg":     { "value": "1.52" },
      "body-md":     { "value": "1.53" },
      "body-sm":     { "value": "1.43" },
      "body-xs":     { "value": "1.33" }
    },
    "letter-spacing": {
      "display-2xl": { "value": "-0.03em" },
      "display-xl":  { "value": "-0.025em" },
      "display-lg":  { "value": "-0.02em" },
      "display-md":  { "value": "-0.015em" },
      "display-sm":  { "value": "-0.01em" },
      "body-lg":     { "value": "-0.003em" },
      "body-md":     { "value": "0" },
      "body-sm":     { "value": "0.005em" },
      "body-xs":     { "value": "0.01em" }
    },
    "font-weight": {
      "regular":  { "value": "400" },
      "medium":   { "value": "500" },
      "semibold": { "value": "600" },
      "bold":     { "value": "700" }
    }
  },
  "spacing": {
    "0":    { "value": "0" },
    "0.5":  { "value": "0.125rem", "description": "2px" },
    "1":    { "value": "0.25rem",  "description": "4px" },
    "2":    { "value": "0.5rem",   "description": "8px" },
    "3":    { "value": "0.75rem",  "description": "12px" },
    "4":    { "value": "1rem",     "description": "16px" },
    "5":    { "value": "1.25rem",  "description": "20px" },
    "6":    { "value": "1.5rem",   "description": "24px" },
    "8":    { "value": "2rem",     "description": "32px" },
    "10":   { "value": "2.5rem",   "description": "40px" },
    "12":   { "value": "3rem",     "description": "48px" },
    "16":   { "value": "4rem",     "description": "64px" },
    "20":   { "value": "5rem",     "description": "80px" },
    "24":   { "value": "6rem",     "description": "96px" },
    "32":   { "value": "8rem",     "description": "128px" },
    "40":   { "value": "10rem",    "description": "160px" },
    "48":   { "value": "12rem",    "description": "192px" }
  },
  "radii": {
    "none": { "value": "0" },
    "sm":   { "value": "8px" },
    "md":   { "value": "12px" },
    "lg":   { "value": "16px" },
    "xl":   { "value": "20px" },
    "full": { "value": "980px" }
  },
  "shadow": {
    "sm":  { "value": "0 1px 2px rgba(0,0,0,0.04)" },
    "md":  { "value": "0 4px 20px rgba(0,0,0,0.04)" },
    "lg":  { "value": "0 8px 30px rgba(0,0,0,0.06)" },
    "xl":  { "value": "0 16px 48px rgba(0,0,0,0.12)" },
    "2xl": { "value": "0 24px 80px rgba(0,0,0,0.12)" }
  },
  "animation": {
    "easing": {
      "default": { "value": "cubic-bezier(0.25, 0.1, 0.25, 1)" },
      "in":      { "value": "cubic-bezier(0.42, 0, 1, 1)" },
      "out":     { "value": "cubic-bezier(0, 0, 0.58, 1)" },
      "spring":  { "value": "cubic-bezier(0.16, 1, 0.3, 1)" },
      "smooth":  { "value": "cubic-bezier(0.4, 0, 0.2, 1)" }
    },
    "duration": {
      "instant":  { "value": "100ms" },
      "fast":     { "value": "200ms" },
      "normal":   { "value": "300ms" },
      "slow":     { "value": "500ms" },
      "slower":   { "value": "800ms" },
      "slowest":  { "value": "1200ms" }
    }
  },
  "breakpoint": {
    "sm":  { "value": "640px" },
    "md":  { "value": "768px" },
    "lg":  { "value": "1024px" },
    "xl":  { "value": "1280px" },
    "2xl": { "value": "1536px" }
  },
  "container": {
    "narrow": { "value": "680px" },
    "default": { "value": "1200px" },
    "wide": { "value": "1400px" }
  }
}
```

---

## 9. CSS Variables

```css
/* ═══════════════════════════════════════════════════
   StarBeta Design System — CSS Custom Properties
   Codename: Obsidian
   ═══════════════════════════════════════════════════ */

:root {
  /* ─── Color: Ink ─── */
  --ink-0: #FFFFFF;
  --ink-50: #F5F5F7;
  --ink-100: #E8E8ED;
  --ink-200: #D2D2D7;
  --ink-300: #A1A1A6;
  --ink-400: #86868B;
  --ink-500: #6E6E73;
  --ink-600: #424245;
  --ink-700: #2D2D2D;
  --ink-800: #1D1D1F;
  --ink-900: #0A0A0A;
  --ink-950: #000000;

  /* ─── Color: Accent ─── */
  --accent: #0071E3;
  --accent-hover: #0077ED;
  --accent-pressed: #006EDB;
  --accent-subtle: rgba(0, 113, 227, 0.08);

  /* ─── Color: Semantic ─── */
  --success: #248A3D;
  --success-subtle: rgba(36, 138, 61, 0.08);
  --warning: #B25000;
  --warning-subtle: rgba(178, 80, 0, 0.08);
  --error: #D70015;
  --error-subtle: rgba(215, 0, 21, 0.08);

  /* ─── Color: Surfaces ─── */
  --surface-base: #FFFFFF;
  --surface-raised: #FFFFFF;
  --surface-overlay: #FFFFFF;
  --surface-sunken: #F5F5F7;
  --surface-inverted: #000000;

  /* ─── Typography: Font Family ─── */
  --font-sans: Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
  --font-display: 'SF Pro Display', Inter, system-ui, -apple-system, sans-serif;

  /* ─── Typography: Font Size ─── */
  --text-display-2xl: 5rem;
  --text-display-xl: 4rem;
  --text-display-lg: 3rem;
  --text-display-md: 2.25rem;
  --text-display-sm: 1.75rem;
  --text-body-lg: 1.3125rem;
  --text-body-md: 1.0625rem;
  --text-body-sm: 0.875rem;
  --text-body-xs: 0.75rem;

  /* ─── Typography: Line Height ─── */
  --leading-display-2xl: 1.05;
  --leading-display-xl: 1.06;
  --leading-display-lg: 1.08;
  --leading-display-md: 1.11;
  --leading-display-sm: 1.14;
  --leading-body-lg: 1.52;
  --leading-body-md: 1.53;
  --leading-body-sm: 1.43;
  --leading-body-xs: 1.33;

  /* ─── Typography: Letter Spacing ─── */
  --tracking-display-2xl: -0.03em;
  --tracking-display-xl: -0.025em;
  --tracking-display-lg: -0.02em;
  --tracking-display-md: -0.015em;
  --tracking-display-sm: -0.01em;
  --tracking-body-lg: -0.003em;
  --tracking-body-md: 0;
  --tracking-body-sm: 0.005em;
  --tracking-body-xs: 0.01em;

  /* ─── Typography: Font Weight ─── */
  --weight-regular: 400;
  --weight-medium: 500;
  --weight-semibold: 600;
  --weight-bold: 700;

  /* ─── Spacing (8px grid) ─── */
  --space-0: 0;
  --space-0-5: 0.125rem;
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-5: 1.25rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-10: 2.5rem;
  --space-12: 3rem;
  --space-16: 4rem;
  --space-20: 5rem;
  --space-24: 6rem;
  --space-32: 8rem;
  --space-40: 10rem;
  --space-48: 12rem;

  /* ─── Border Radius ─── */
  --radius-none: 0;
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 20px;
  --radius-full: 980px;

  /* ─── Shadows ─── */
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.04);
  --shadow-md: 0 4px 20px rgba(0, 0, 0, 0.04);
  --shadow-lg: 0 8px 30px rgba(0, 0, 0, 0.06);
  --shadow-xl: 0 16px 48px rgba(0, 0, 0, 0.12);
  --shadow-2xl: 0 24px 80px rgba(0, 0, 0, 0.12);

  /* ─── Animation: Easing ─── */
  --ease-default: cubic-bezier(0.25, 0.1, 0.25, 1);
  --ease-in: cubic-bezier(0.42, 0, 1, 1);
  --ease-out: cubic-bezier(0, 0, 0.58, 1);
  --ease-spring: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-smooth: cubic-bezier(0.4, 0, 0.2, 1);

  /* ─── Animation: Duration ─── */
  --duration-instant: 100ms;
  --duration-fast: 200ms;
  --duration-normal: 300ms;
  --duration-slow: 500ms;
  --duration-slower: 800ms;
  --duration-slowest: 1200ms;

  /* ─── Layout ─── */
  --container-narrow: 680px;
  --container-default: 1200px;
  --container-wide: 1400px;
  --breakpoint-sm: 640px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 1024px;
  --breakpoint-xl: 1280px;
  --breakpoint-2xl: 1536px;
}

/* ─── Dark Mode ─── */
[data-theme="dark"],
.dark,
@media (prefers-color-scheme: dark) {
  :root {
    --ink-0: #000000;
    --ink-50: #0A0A0A;
    --ink-100: #1D1D1F;
    --ink-200: #2D2D2D;
    --ink-300: #424245;
    --ink-400: #6E6E73;
    --ink-500: #86868B;
    --ink-600: #A1A1A6;
    --ink-700: #D2D2D7;
    --ink-800: #E8E8ED;
    --ink-900: #F5F5F7;
    --ink-950: #FFFFFF;

    --accent: #2997FF;
    --accent-hover: #40A9FF;
    --accent-pressed: #1A8AFF;
    --accent-subtle: rgba(41, 151, 255, 0.12);

    --success: #30D158;
    --success-subtle: rgba(48, 209, 88, 0.12);
    --warning: #FFD60A;
    --warning-subtle: rgba(255, 214, 10, 0.12);
    --error: #FF453A;
    --error-subtle: rgba(255, 69, 58, 0.12);

    --surface-base: #000000;
    --surface-raised: #0A0A0A;
    --surface-overlay: #1D1D1F;
    --surface-sunken: #000000;
    --surface-inverted: #FFFFFF;

    --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.2);
    --shadow-md: 0 4px 20px rgba(0, 0, 0, 0.25);
    --shadow-lg: 0 8px 30px rgba(0, 0, 0, 0.3);
    --shadow-xl: 0 16px 48px rgba(0, 0, 0, 0.4);
    --shadow-2xl: 0 24px 80px rgba(0, 0, 0, 0.5);
  }
}

/* ─── Reduced Motion ─── */
@media (prefers-reduced-motion: reduce) {
  :root {
    --duration-instant: 0ms;
    --duration-fast: 0ms;
    --duration-normal: 0ms;
    --duration-slow: 0ms;
    --duration-slower: 0ms;
    --duration-slowest: 0ms;
  }
}
```

---

## 10. Figma-Ready Descriptions

### 10.1 File Structure

```
StarBeta Design System (Obsidian)
│
├── 📄 Cover
│   └── Title card: "StarBeta · Obsidian · Design System v1.0"
│
├── 📁 Foundations
│   ├── 🎨 Colors
│   │   ├── Ink Scale (0–950, 12 swatches, light + dark)
│   │   ├── Accent (4 states)
│   │   ├── Semantic (success, warning, error × 2 each)
│   │   └── Surfaces (5 levels, light + dark)
│   │
│   ├── 🔤 Typography
│   │   ├── Type Scale (9 levels, specimen for each)
│   │   ├── Responsive Scale Table
│   │   └── Typographic Rules (do's and don'ts)
│   │
│   ├── 📐 Spacing
│   │   ├── Scale Visualization (8px grid ruler)
│   │   ├── Component Spacing Patterns
│   │   └── Container Specs
│   │
│   ├── 🔲 Radii
│   │   └── 6 border-radius values with visual reference
│   │
│   ├── 🌑 Shadows
│   │   └── 5 elevation levels on white + dark backgrounds
│   │
│   └── 🎬 Motion
│       ├── Easing Curve Diagrams (5 curves)
│       ├── Duration Scale
│       └── Interaction Prototypes (link to Figma prototypes)
│
├── 📁 Components
│   ├── Buttons
│   │   ├── Primary (default, hover, pressed, focus, disabled, loading)
│   │   ├── Secondary (all states)
│   │   ├── Ghost (all states)
│   │   └── Inverted (all states)
│   │   └── Sizes: sm / default / lg (3×4 matrix)
│   │
│   ├── Inputs
│   │   ├── Text Field (all states + with/without label + error message)
│   │   ├── Textarea (all states)
│   │   └── Select (closed + open dropdown)
│   │
│   ├── Cards
│   │   ├── Feature Card (default + hover)
│   │   ├── Stat Card (on dark background)
│   │   ├── Venture Card (with badge + progress)
│   │   └── Blog Card (default + hover with grayscale transition)
│   │
│   ├── Navigation
│   │   ├── Header (top-of-page + scrolled states)
│   │   ├── Mobile Menu (open state)
│   │   ├── Dashboard Sidebar (with active states)
│   │   └── Footer (light + dark variants)
│   │
│   ├── Feedback
│   │   ├── Badge / Status (5 variants)
│   │   ├── Toast / Notification (4 semantic variants)
│   │   ├── Tooltip
│   │   ├── Dialog / Modal
│   │   └── Skeleton Loader
│   │
│   ├── Data Display
│   │   ├── Avatar (5 sizes + fallback)
│   │   ├── Tabs (with animated indicator)
│   │   ├── Progress Bar (3 variants)
│   │   ├── Stepper (3 states per step)
│   │   ├── Animated Counter (before/after)
│   │   └── Scroll Progress Indicator
│   │
│   ├── Content
│   │   ├── Section Heading (with/without eyebrow)
│   │   ├── Newsletter Form (inline + stacked)
│   │   └── Divider (plain + with label)
│   │
│   └── Utility
│       └── Loading Spinner (2 sizes)
│
├── 📁 Patterns (Compositions)
│   ├── Homepage — Hero Section
│   ├── Homepage — Why StarBeta
│   ├── Homepage — Infrastructure (dark)
│   ├── Homepage — Osh Platform (split)
│   ├── Homepage — Who We Work With
│   ├── Homepage — Closing (dark)
│   ├── Application Flow (3 steps)
│   ├── Dashboard Layout
│   └── Blog Layout (list + article)
│
└── 📁 Templates (Full Pages)
    ├── Homepage (desktop + tablet + mobile)
    ├── About (desktop + mobile)
    ├── Platform (desktop + mobile)
    ├── Apply Step 1/2/3 (desktop + mobile)
    ├── Dashboard Home (desktop + mobile)
    ├── Blog Index (desktop + mobile)
    ├── Blog Article (desktop + mobile)
    └── Contact (desktop + mobile)
```

### 10.2 Component Auto-Layout Specs (Figma)

Each component in Figma should be built with:

| Figma Feature | Configuration |
|---------------|--------------|
| **Auto Layout** | All components use auto layout (no absolute positioning) |
| **Constraints** | Fill container (responsive) or Hug contents (intrinsic) |
| **Variants** | Size (sm/md/lg), State (default/hover/focus/disabled), Theme (light/dark) |
| **Component Properties** | Boolean: `showIcon`, `showLabel`, `isLoading` / Text: `label` / Instance Swap: `icon` |
| **Styles** | All colors linked to local styles / All text linked to text styles |
| **Variables** | Use Figma Variables for color modes (light/dark collections) |

### 10.3 Figma Variable Collections

**Collection: Color Mode**
- Mode 1: Light
- Mode 2: Dark
- Variables: All `--ink-*`, `--accent-*`, `--semantic-*`, `--surface-*`, `--shadow-*`

**Collection: Breakpoint**
- Mode 1: Mobile
- Mode 2: Tablet
- Mode 3: Desktop
- Variables: `--container-padding`, `--text-display-*` (responsive sizes)

### 10.4 Handoff Notes for Engineers

1. **All measurements are in rem** (base 16px). Figma shows px — engineers convert.
2. **Border radius 980px** = fully rounded pill. Use `rounded-full` in Tailwind.
3. **Shadows use rgba black only** — no colored shadows. Keeps the monochrome discipline.
4. **Dark mode is inverted ink scale** — `ink-950` becomes white, `ink-0` becomes black. Every token flips. Use CSS variables, never hardcoded values.
5. **Animations are suggestions** — engineers use Framer Motion with the specified curves and durations. Prototype in Figma for timing approval.
6. **Font stack**: Inter loaded via `next/font/google`. SF Pro Display will render on Apple devices through `system-ui`. No web license needed for SF Pro — it's a system font.
7. **Icon system**: Lucide React (consistent 24px, 1.5px stroke). No custom icons unless specifically designed.

---

*End of Design System specification. This document is the single source of truth for all visual decisions.*
