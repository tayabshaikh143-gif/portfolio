# Design System — Field Index

Tayab Shaikh's portfolio uses a deliberate editorial-technical visual language called **Field Index**. This document records the durable design decisions so future edits stay coherent.

## 1. Personality

A working index for an engineer in formation: calm, precise, honest about the learning stage, and warmer than a typical developer template. Technical details are allowed to be visible, but they must remain readable.

## 2. Colour

| Token | Value | Role |
|---|---|---|
| `--ink` | `#0b1a14` | Hero, objective, case study, contact, footer |
| `--ink-soft` | `#11251c` | Raised dark surfaces |
| `--paper` | `#f1f0e9` | Main light ground |
| `--surface` | `#faf9f4` | Cards and forms |
| `--tint` | `#e7e9df` | Alternate section ground |
| `--accent` | `#ff5a36` | Primary action, focus marks, highlights |
| `--accent-strong` | `#b23a1c` | Accessible orange text on light |
| `--muted` | `#586158` | Secondary light text |
| `--muted-on-ink` | `#aab6ab` | Secondary text on dark |
| `--line` | `#d4d7cc` | Light rules |
| `--line-on-ink` | `rgba(241,240,233,.16)` | Dark rules |

Rules:

- Orange is an accent, not a page ground.
- Never place `--accent` as small text on `--paper`; use `--accent-strong`.
- Large dark sections alternate with paper sections to pace the page.
- Keep the monochrome technical drawings monochrome when adding them.

## 3. Typography

- Display: **Bricolage Grotesque Variable** — names, section headings, expressive statements.
- Body/UI: **Schibsted Grotesk Variable** — body, metadata, labels, forms, navigation.
- Display headings use tight tracking (`-0.03em` to `-0.065em`) and short line-height.
- Body copy stays at 16px or above.
- Metadata can be small, but not below roughly 10px on mobile.
- No separate italic display styling; emphasis comes from scale, colour, and position.

## 4. Spacing and layout

- Container: `min(1280px, 100% - 2 × gutter)`, centred. Gutters grow, the content measure does not.
- Section rhythm: generous vertical space, marked by numbered rails on desktop.
- Cards use a small radius set (`4px` controls, `18px` panels).
- Full-width dark bands are used for objective, case study, contact, and footer.
- Asymmetry is intentional: the about facts, case-study sidebar, and resume sheet sit beside wider content.

## 5. Motion

The owner's explicit preference is **slower and smoother**, not snappy UI micro-motion. The page therefore separates marketing-scale motion from interaction feedback.

### Marketing entrance

- Hero name lines: masked rise, about **1.25s**.
- Supporting hero content: **0.85–0.95s**.
- Focus-map card: rises **20px** over **1.05s** without opacity fading, so content is readable immediately.
- Section reveals: **0.9s**, once per element.
- Group stagger: **0.12s** between items.
- Easing: `cubic-bezier(0.24, 0.72, 0.24, 1)`.

### Interaction feedback

- Hover transitions: **160ms** with `--ease-out`.
- Press feedback: **120ms** with `scale(0.97)`.
- Hover motion is gated behind `(hover: hover) and (pointer: fine)`; touch devices get non-sticky rest states.
- Motion shorthands are hardware-accelerated by Motion 14; LazyMotion keeps the initial bundle smaller.
- Reduced motion is a real requirement, not an afterthought: the motion kit and CSS both respect it.

### Motion rules

- Animate only `transform` and `opacity`, except tiny, non-layout feedback.
- Do not animate `width`, `height`, `top`, `left`, `margin`, or `padding`.
- No `scale(0)` entrances.
- Use transitions for rapidly triggered states, not keyframes.
- Stagger must never block interaction.
- One masked display headline per page is enough.

The reusable source is in [`src/motion`](src/motion), with copy instructions in [`src/motion/README.md`](src/motion/README.md).

## 6. Interaction

- Buttons have visible hover and pressed states, a minimum 48px touch height, and visible keyboard focus.
- The mobile menu trigger is 44×44px, and the close control is 44×44px.
- The full-screen menu traps focus, sets background content inert, locks scroll, and restores focus on close.
- Form fields use persistent labels, 16px text, inline errors, `aria-invalid`, and `aria-describedby`.
- The contact form opens a prepared email draft; it does not silently submit data anywhere.
- Touch targets should stay at least 24×24px, preferably 44×44px for primary controls.
- Hover-only effects must have a touch equivalent or a static fallback.

## 7. Mobile baseline

- Viewport supports `viewport-fit=cover` and interactive resizing.
- Safe-area insets are included on header, menu, and footer.
- Tap highlight is removed and replaced with real `:active` feedback.
- `touch-action: manipulation` is applied to controls.
- Inputs are 16px to prevent iOS focus zoom.
- `100svh` is used for the hero/menu; page scrolling is never hijacked.

## 8. Accessibility

- Target: WCAG 2.1 AA.
- Semantic landmarks and heading order.
- Skip link.
- Focus-visible styling on every interactive element.
- Reduced motion fallbacks.
- Colour contrast verified with axe at desktop and mobile.
- 200% text zoom checked with no clipped content.
- The mobile menu and form states are tested with keyboard and focus management.

## 9. Reuse and library notes

- `motion` is the only runtime animation library.
- `Skiper UI` and `Vengeance UI` are kept as separate local design libraries/skills. Their heavyweight Tailwind components are not forced into this bespoke CSS codebase; only interaction principles that fit are used.
- Update content from `src/data/`, not by editing section markup.
- Update design tokens here and in `src/styles.css` together.

---

Last updated: November 2026.
