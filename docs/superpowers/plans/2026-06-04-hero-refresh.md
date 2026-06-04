# Hero Section Refresh Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Remove the generic AI/SaaS aesthetic from the hero section by transforming the right capabilities panel into a dark photo-backed industrial readout and eliminating the SaaS-style radial glow.

**Architecture:** Two-file change only. CSS changes in `src/index.css` restyle the hero background and right panel. JSX changes in `src/App.jsx` swap checkmark icons for mono row numbers and add a corner crosshair mark. No new components, no new files.

**Tech Stack:** React (JSX), vanilla CSS custom properties, IBM Plex Mono / Archivo fonts, Vite dev server

**Spec:** `docs/superpowers/specs/2026-06-04-hero-refresh-design.md`

---

## File Map

| File | What changes |
|------|-------------|
| `src/index.css` | Remove `hero::after`; update `hero::before` mask; restyle `.hero-stats` as dark photo panel; update `.hero-stats .row` dividers and text; add `.row-num` and `.crosshair` classes; remove now-unused `.hero-stats .tick` styles |
| `src/App.jsx` | Remove `<span class="tick">` SVG elements from hero rows; add `<span class="row-num">` numbers; add corner crosshair SVG; trim lead paragraph |

---

## Task 1: Remove hero::after radial glow

**Files:**
- Modify: `src/index.css` (lines 356–367, the `hero::after` rule)

- [ ] **Step 1: Delete the `hero::after` rule from `src/index.css`**

Remove this entire block:

```css
.hero::after {
  /* gold radial glow */
  content: "";
  position: absolute;
  top: -20%;
  right: -10%;
  width: 780px;
  height: 780px;
  background: radial-gradient(circle, rgba(245, 180, 50, 0.22), transparent 62%);
  filter: blur(25px);
  pointer-events: none;
}
```

- [ ] **Step 2: Run dev server and verify the glow is gone from the hero**

```bash
cd /Users/ayobamiolowookere/Apexsts && npm run dev
```

Open browser at the local URL. The top-right of the hero should no longer have a gold haze.

- [ ] **Step 3: Commit**

```bash
git add src/index.css
git commit -m "style(hero): remove SaaS-style radial glow from hero background"
```

---

## Task 2: Update hero::before blueprint grid mask

**Files:**
- Modify: `src/index.css` (the `hero::before` rule, `mask-image` property)

- [ ] **Step 1: Replace the `mask-image` in `hero::before`**

Find the `hero::before` block (currently around line 344–354) and change only the `mask-image` line:

**Before:**
```css
mask-image: radial-gradient(ellipse 90% 80% at 75% 20%, #000 35%, transparent 80%);
```

**After:**
```css
mask-image: linear-gradient(135deg, transparent 5%, #000 35%, #000 75%, transparent 100%);
```

The full updated rule should look like:

```css
.hero::before {
  /* blueprint grid */
  content: "";
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(245, 180, 50, 0.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(245, 180, 50, 0.06) 1px, transparent 1px);
  background-size: 54px 54px;
  mask-image: linear-gradient(135deg, transparent 5%, #000 35%, #000 75%, transparent 100%);
}
```

- [ ] **Step 2: Verify in browser**

The blueprint grid should now show as a diagonal band sweeping from top-left toward the right panel, rather than a radial spotlight.

- [ ] **Step 3: Commit**

```bash
git add src/index.css
git commit -m "style(hero): change blueprint grid mask to diagonal band"
```

---

## Task 3: Transform .hero-stats to dark photo panel (CSS)

**Files:**
- Modify: `src/index.css` (the `.hero-stats` rule and related rules)

- [ ] **Step 1: Replace the `.hero-stats` rule**

**Remove the existing rule:**
```css
.hero-stats {
  border: 1px solid var(--color-border);
  background: rgba(255, 255, 255, 0.85);
  padding: 6px;
  backdrop-filter: blur(8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.03);
}
```

**Replace with:**
```css
.hero-stats {
  position: relative;
  padding: 6px;
  border: 1.5px solid rgba(245, 180, 50, 0.35);
  border-top: 3px solid var(--brand-gold);
  background-image: url('/hero.png');
  background-size: cover;
  background-position: center;
}

.hero-stats::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(160deg, rgba(0,0,0,0.84) 0%, rgba(0,0,0,0.70) 100%);
  z-index: 0;
}

.hero-stats > * {
  position: relative;
  z-index: 1;
}
```

- [ ] **Step 2: Verify in browser**

The right panel should now appear dark with a dim industrial photo bleeding through. The `CAPABILITIES` tag should still be visible floating above the top edge.

- [ ] **Step 3: Commit**

```bash
git add src/index.css
git commit -m "style(hero): transform capabilities panel to dark photo-backed card"
```

---

## Task 4: Update row dividers, text colour, and tick styles (CSS)

**Files:**
- Modify: `src/index.css`

- [ ] **Step 1: Update `.hero-stats .row` border-bottom**

Find:
```css
.hero-stats .row {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px 20px;
  border-bottom: 1px solid var(--color-border);
}
```

Change only `border-bottom`:
```css
.hero-stats .row {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.10);
}
```

- [ ] **Step 2: Update `.hero-stats .row span` text colour**

Find:
```css
.hero-stats .row span {
  font-size: .92rem;
  font-weight: 600;
  color: var(--brand-black);
}
```

Change `color`:
```css
.hero-stats .row span {
  font-size: .92rem;
  font-weight: 600;
  color: #ffffff;
}
```

- [ ] **Step 3: Remove the now-unused `.hero-stats .tick` rules**

Delete these two blocks entirely (the tick SVG elements will be removed from JSX in Task 5):

```css
.hero-stats .tick {
  width: 30px;
  height: 30px;
  flex: none;
  display: grid;
  place-items: center;
  background: rgba(245, 180, 50, 0.15);
  color: var(--brand-black);
  border-radius: 2px;
}

.hero-stats .tick svg {
  width: 16px;
  height: 16px;
}
```

- [ ] **Step 4: Add `.row-num` and `.crosshair` utility classes**

Append after the `.hero-stats` block:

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

.hero-stats .crosshair {
  position: absolute;
  top: 14px;
  right: 14px;
  z-index: 2;
  pointer-events: none;
}
```

- [ ] **Step 5: Commit**

```bash
git add src/index.css
git commit -m "style(hero): update panel row colours and add row-num/crosshair classes"
```

---

## Task 5: Update App.jsx hero panel markup and lead paragraph

**Files:**
- Modify: `src/App.jsx`

- [ ] **Step 1: Trim the lead paragraph**

Find (around line 118–121):
```jsx
<p className="lead reveal d2">
  APEX Supply and Technical Services Ltd delivers industrial materials, engineering equipment, technical support, manpower solutions, construction services, facility management, and industrial consultancy to organizations across Nigeria.
</p>
```

Replace with:
```jsx
<p className="lead reveal d2">
  APEX delivers industrial materials, engineering equipment, and technical support to organizations across Nigeria — from procurement through to facility management.
</p>
```

- [ ] **Step 2: Add the corner crosshair SVG to `.hero-stats`**

Find the opening of `.hero-stats` div (around line 132):
```jsx
<div className="hero-stats">
  <span className="panel-tag">Capabilities</span>
```

Replace with:
```jsx
<div className="hero-stats">
  <span className="panel-tag">Capabilities</span>
  <span className="crosshair" aria-hidden="true">
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <line x1="10" y1="0" x2="10" y2="20" stroke="rgba(245,180,50,0.5)" strokeWidth="1"/>
      <line x1="0" y1="10" x2="20" y2="10" stroke="rgba(245,180,50,0.5)" strokeWidth="1"/>
      <circle cx="10" cy="10" r="3" stroke="rgba(245,180,50,0.5)" strokeWidth="1"/>
    </svg>
  </span>
```

- [ ] **Step 3: Replace all five tick icons with row numbers**

Each of the five `.row` divs currently has a `<span className="tick">` with an SVG checkmark. Replace each one as follows. Do all five in sequence.

**Row 1 — Industrial Supply Solutions**

Remove:
```jsx
<span className="tick">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 6 9 17l-5-5"/>
  </svg>
</span>
```
Add:
```jsx
<span className="row-num">01</span>
```

**Row 2 — Engineering & Technical Services**

Remove the same `<span className="tick">` SVG block, add:
```jsx
<span className="row-num">02</span>
```

**Row 3 — Procurement & Logistics**

Remove the same `<span className="tick">` SVG block, add:
```jsx
<span className="row-num">03</span>
```

**Row 4 — Construction & Facility Management**

Remove the same `<span className="tick">` SVG block, add:
```jsx
<span className="row-num">04</span>
```

**Row 5 — Manpower & Outsourcing Solutions**

Remove the same `<span className="tick">` SVG block, add:
```jsx
<span className="row-num">05</span>
```

- [ ] **Step 4: Verify the final `.hero-stats` JSX looks like this**

```jsx
<div className="hero-stats">
  <span className="panel-tag">Capabilities</span>
  <span className="crosshair" aria-hidden="true">
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <line x1="10" y1="0" x2="10" y2="20" stroke="rgba(245,180,50,0.5)" strokeWidth="1"/>
      <line x1="0" y1="10" x2="20" y2="10" stroke="rgba(245,180,50,0.5)" strokeWidth="1"/>
      <circle cx="10" cy="10" r="3" stroke="rgba(245,180,50,0.5)" strokeWidth="1"/>
    </svg>
  </span>
  <div className="row">
    <span className="row-num">01</span>
    <span>Industrial Supply Solutions</span>
  </div>
  <div className="row">
    <span className="row-num">02</span>
    <span>Engineering &amp; Technical Services</span>
  </div>
  <div className="row">
    <span className="row-num">03</span>
    <span>Procurement &amp; Logistics</span>
  </div>
  <div className="row">
    <span className="row-num">04</span>
    <span>Construction &amp; Facility Management</span>
  </div>
  <div className="row">
    <span className="row-num">05</span>
    <span>Manpower &amp; Outsourcing Solutions</span>
  </div>
</div>
```

- [ ] **Step 5: Commit**

```bash
git add src/App.jsx
git commit -m "feat(hero): replace tick icons with mono row numbers, add crosshair mark, trim lead copy"
```

---

## Task 6: Final visual verification

- [ ] **Step 1: Start dev server (if not already running)**

```bash
cd /Users/ayobamiolowookere/Apexsts && npm run dev
```

- [ ] **Step 2: Check the hero at full desktop width (≥1280px)**

Confirm:
- Right panel is dark with a faint industrial image bleeding through
- Gold top border on the right panel is visible
- "CAPABILITIES" tag floats above the panel top edge in black/gold
- Crosshair mark appears in top-right of panel
- Row numbers `01`–`05` in gold mono appear instead of checkmarks
- Capability label text is white
- No gold radial glow in the hero background
- Blueprint grid shows as a diagonal band

- [ ] **Step 3: Check at mobile width (≤860px)**

The hero grid collapses to a single column. Confirm:
- Dark panel still looks correct below the text column
- No clipping of the "CAPABILITIES" tag
- Row text and numbers remain readable

- [ ] **Step 4: Final commit if any polish tweaks were made**

```bash
git add src/index.css src/App.jsx
git commit -m "style(hero): final polish after visual review"
```
