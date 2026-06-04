---
name: hero-refresh-design
description: Hero section refresh to remove generic AI/SaaS landing page feel while maintaining existing design system
metadata:
  type: project
---

# Hero Section Refresh — Design Spec

**Date:** 2026-06-04  
**Goal:** Remove the generic AI/SaaS landing page aesthetic from the hero section while maintaining the existing black/gold/white design system, typography (Archivo, IBM Plex Sans, IBM Plex Mono), and overall page consistency.

---

## Problem

Three elements make the current hero read as a generic AI/SaaS landing page:

1. **Right panel** — white card with checkmark icons and a capability list. This is the most common SaaS/AI hero pattern.
2. **`hero::after` radial glow** — a 780px soft gold bubble in the top-right. A hallmark of SaaS product pages.
3. **Lead paragraph** — dense, 2.5-line list of every service. Reads like boilerplate company copy.

---

## Approach

**Photo Strip Panel (Approach B):** Use `public/hero.png` as the background of the right capabilities panel with a dark overlay. Redesign the panel rows to use mono row numbers instead of checkmark icons. Remove the radial glow and adjust the blueprint grid mask. Trim the lead paragraph.

---

## Section 1 — Right Panel

### CSS changes to `.hero-stats`

- **Remove:** `background: rgba(255, 255, 255, 0.85)`, `border: 1px solid var(--color-border)`, `backdrop-filter: blur(8px)`
- **Add:**
  - `background-image: url('/hero.png')` + `background-size: cover` + `background-position: center`
  - `::before` pseudo-element: `position: absolute; inset: 0; background: linear-gradient(160deg, rgba(0,0,0,0.84) 0%, rgba(0,0,0,0.70) 100%); content: ""; z-index: 0;`
  - `position: relative` (do NOT add `overflow: hidden` — `.panel-tag` uses `top: -14px` and would be clipped)
  - `border: 1.5px solid rgba(245, 180, 50, 0.35)`
  - `border-top: 3px solid var(--brand-gold)`
  - Remove `box-shadow: 0 20px 40px rgba(0, 0, 0, 0.03)` (too light/airy for new dark treatment)
  - Add rule `.hero-stats > * { position: relative; z-index: 1; }` so all direct children sit above the `::before` overlay

### Row content changes (App.jsx)

- **Remove** the `<span class="tick">` SVG checkmark icons from every row
- **Add** mono row numbers before each capability label: `<span class="row-num">01</span>`, `02`, `03`, `04`, `05`

### CSS changes to `.hero-stats .row`

- `border-bottom: 1px solid rgba(255,255,255,0.10)` (was `var(--color-border)`)

### CSS changes to `.hero-stats .row span` (the label text)

- `color: #ffffff` (was `var(--brand-black)`)

### New `.row-num` class

```css
.hero-stats .row-num {
  font-family: 'IBM Plex Mono', monospace;
  font-size: .64rem;
  font-weight: 600;
  color: var(--brand-gold);
  letter-spacing: .12em;
  flex: none;
  width: 24px;
}
```

### Corner registration mark

Add a thin SVG crosshair pinned to `position: absolute; top: 14px; right: 14px; z-index: 2` inside `.hero-stats`. Size: 20×20px. Stroke: `rgba(245,180,50,0.5)`. Communicates "technical drawing / engineering document."

```svg
<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="rgba(245,180,50,0.5)" strokeWidth="1">
  <line x1="10" y1="0" x2="10" y2="20"/>
  <line x1="0" y1="10" x2="20" y2="10"/>
  <circle cx="10" cy="10" r="3"/>
</svg>
```

### Panel tag

No change — already black background with gold mono text. Works unchanged on the dark panel.

---

## Section 2 — Background Treatment

### Remove `hero::after`

Delete the `hero::after` rule entirely. The photo panel provides the right-side visual weight. No more floating gold glow.

### Update `hero::before` mask

Change the `mask-image` from:
```css
mask-image: radial-gradient(ellipse 90% 80% at 75% 20%, #000 35%, transparent 80%);
```
To:
```css
mask-image: linear-gradient(135deg, transparent 5%, #000 35%, #000 75%, transparent 100%);
```

This creates a diagonal band of blueprint grid sweeping from top-left toward the panel — reads like a technical drawing margin, not a spotlight.

### Hero background color

No change — stays `var(--bg-offset)` (#f8f9fa). The contrast between the light left column and the dark right panel is the design statement.

### Marquee

No changes.

---

## Section 3 — Lead Paragraph

**Replace current text:**
> "APEX Supply and Technical Services Ltd delivers industrial materials, engineering equipment, technical support, manpower solutions, construction services, facility management, and industrial consultancy to organizations across Nigeria."

**With:**
> "APEX delivers industrial materials, engineering equipment, and technical support to organizations across Nigeria — from procurement through to facility management."

All other text (eyebrow, `h1`, CTA buttons) unchanged.

---

## Files to change

| File | Change |
|------|--------|
| `src/index.css` | `.hero::after` removed; `.hero::before` mask updated; `.hero-stats` dark panel styles; `.hero-stats .row` divider/text colors; new `.row-num` class |
| `src/App.jsx` | Remove `<span class="tick">` SVG icons from hero rows; add `<span class="row-num">` numbers; add corner crosshair SVG; trim lead paragraph |

---

## What does NOT change

- Eyebrow text and styles
- `h1` headline and gold underline on `<em>`
- Both CTA buttons
- Marquee section
- All other page sections (about, services, industries, etc.)
- Color tokens, typography, spacing system
- Responsive breakpoints (dark panel collapses naturally under mobile single-column layout)
