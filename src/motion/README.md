# Motion Kit — a reusable React animation layer

A small set of motion primitives built on [Motion](https://motion.dev/) (the open-source library formerly known as Framer Motion). This folder is deliberately self-contained so it can be copied into future React or Vite projects.

**Library:** `motion` (MIT)
**React import path:** `motion/react`
**Used in this portfolio for:** the hero line reveal, section entrances, skill/project/card staggering, and the contact/profile reveals.

---

## 1. Install in another React project

```bash
npm install motion
```

Copy the `src/motion` folder into the other project's `src` directory:

```text
other-project/
└─ src/
   └─ motion/
      ├─ MotionProvider.jsx
      ├─ Entrance.jsx
      ├─ Reveal.jsx
      ├─ Stagger.jsx
      ├─ MaskedLine.jsx
      ├─ presets.js
      └─ index.js
```

Wrap the application once:

```jsx
// src/main.jsx
import MotionProvider from "./motion/MotionProvider";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <MotionProvider>
      <App />
    </MotionProvider>
  </StrictMode>,
);
```

`MotionProvider` uses `LazyMotion` with `domAnimation`, so the full Motion feature bundle is not shipped up front. Keep using `m` rather than `motion` when copying the primitives.

Then import only what the page needs:

```jsx
import {
  Entrance,
  MaskedLine,
  Reveal,
  Stagger,
  StaggerItem,
} from "./motion";
```

---

## 2. What each primitive does

### `Entrance`

For content visible on first paint, usually the hero. It animates in once on mount.

```jsx
<Entrance as="p" className="hero__role" delay={0.2} duration={0.9} y={10}>
  Software Engineering Student
</Entrance>
```

- `as`: any HTML tag supported by Motion (`div`, `p`, `header`, `section`, `article`, `li`, `a`, `dl`…)
- `delay`: seconds
- `duration`: seconds
- `y`: vertical offset in pixels; set to `0` for a fade-only entrance
- `fade`: defaults to `true`. Set `fade={false}` for hero content that must stay readable from the first frame; it will move without an opacity fade.

### `Reveal`

For content that should appear when scrolled into view. The element reveals once by default.

```jsx
<Reveal className="about__layout" y={20} amount={0.15}>
  ...
</Reveal>
```

- `amount`: how much of the element must be visible before the animation starts (0–1)
- `once`: defaults to `true`, so the element does not animate every time it re-enters
- `delay`: useful for two-column layouts

Use it on groups, not on every paragraph. Motion is hierarchy, not confetti.

### `Stagger` and `StaggerItem`

For grids and lists where individual cards should arrive in sequence.

```jsx
<Stagger className="project-grid" staggerChildren={0.12} amount={0.08}>
  {projects.map((project) => (
    <StaggerItem as="article" className="project-card" key={project.id}>
      ...
    </StaggerItem>
  ))}
</Stagger>
```

- The parent owns the sequence, so items stay easy to reorder.
- `StaggerItem` accepts `as`, `className`, and `y`.
- Set `y={0}` when the card already has a CSS hover transform. Motion would otherwise leave an inline transform that competes with the hover state.

### `MaskedLine`

For one display headline, usually the hero. It slides a line of text up from behind an overflow mask.

```jsx
<h1 className="hero__title">
  <MaskedLine delay={0.1}>Tayab</MaskedLine>
  <MaskedLine delay={0.22}>
    Shaikh<span className="hero__period">.</span>
  </MaskedLine>
</h1>
```

Required CSS:

```css
.masked-line {
  display: block;
  overflow: hidden;
  /* Leaves room for descenders such as g, j, p, q, y. */
  padding-block: 0.02em 0.14em;
  margin-block: -0.02em -0.14em;
}

.masked-line__inner {
  display: block;
  will-change: transform;
}
```

Keep the visible text inside. Do not add `aria-hidden`; screen readers should read it normally.

---

## 3. Motion tokens used by the portfolio

| Token | Value | Use |
|---|---|---|
| Entrances | `0.95–1.25s` | Hero and first-paint reveals |
| Scroll reveals | `0.9s` | Section blocks |
| Card stagger | `0.12s` between items | Skills, projects, profiles |
| Distance | `16–24px` | Enough to feel movement without sliding |
| Easing | `cubic-bezier(0.24, 0.72, 0.24, 1)` | Quiet start, soft finish |

Tune globally in `presets.js`; tune locally only when a layout needs it.

---

## 4. Accessibility rules

- `MotionProvider` uses `reducedMotion="user"`, so OS-level reduced-motion preferences are respected.
- Each primitive also calls `useReducedMotion` and renders content in its final state when motion is reduced.
- The project stylesheet includes a `prefers-reduced-motion` fallback for CSS transitions.
- Never animate text toward or away from a hidden state without a visible static fallback.
- Avoid autoplaying, looping, or flashing motion.
- Keep motion under one second for scroll reveals and under ~1.4 seconds for the hero.
- Do not hijack scrolling. Users must remain in control.

---

## 5. Performance rules

- Animate only `transform` and `opacity`. Do not animate `width`, `height`, `top`, or `left`.
- Use one signature motion per page, not six competing effects.
- Do not wrap every paragraph in a reveal. Much of a good page should be still.
- A large block movement is more expensive than a small one. Use `y={0}` for tall panels when in doubt.
- Prefer CSS for hover and focus feedback; use Motion for entry, sequencing, and scroll state.
- Verify at a phone width and with reduced motion enabled.

---

## 6. Copy checklist for another website

1. `npm install motion`
2. Copy `src/motion` into the new project.
3. Add the `.masked-line` CSS if using `MaskedLine`.
4. Wrap the app in `MotionProvider`.
5. Add `Entrance` to the first viewport.
6. Add `Reveal` to section groups, not to every element.
7. Add `Stagger` only to visible grids and lists.
8. Run a production build.
9. Test keyboard focus, reduced motion, and mobile scrolling.
10. Keep the motion language consistent; do not mix five different easing curves.

---

## 7. Where this portfolio uses it

| Area | Component | Primitive |
|---|---|---|
| Hero title | `Hero.jsx` | `MaskedLine` |
| Hero copy and focus map | `Hero.jsx` / `FocusMap.jsx` | `Entrance` + Motion links |
| Section headings | `Section.jsx` | `Reveal` |
| About blocks | `About.jsx` | `Reveal` |
| Objective | `Objective.jsx` | `Reveal` |
| Education | `Education.jsx` | `Reveal` |
| Skill cards | `Skills.jsx` | `Stagger` + `StaggerItem` |
| Project cards | `Projects.jsx` | `Reveal` + `Stagger` |
| Case study | `CaseStudy.jsx` | `Reveal` |
| Experience | `Experience.jsx` | `Stagger` + `Reveal` |
| Credentials / résumé | `Certifications.jsx`, `Achievements.jsx`, `Resume.jsx` | `Reveal` |
| Profiles | `Profiles.jsx` | `Stagger` + `StaggerItem` |
| Contact | `Contact.jsx` | `Stagger` + `StaggerItem` |

This is intentionally a **starter kit**, not a component marketplace. Adapt the tokens and effects to the new project's visual world.
