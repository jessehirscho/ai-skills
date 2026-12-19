---
name: web-ui-review
description: Use whenever the user asks to review, audit or lint existing UI code (JSX/TSX/CSS/Tailwind/HTML) against a web interface checklist — "review my UI", "check accessibility", "audit this component", "UX review", "is this form OK", "check my site against best practices", "pre-launch UI pass". Produces terse file:line findings covering a11y, focus, forms, motion, typography, images, touch, dark mode, i18n and hydration. Not for designing new UI (use frontend-design), SEO/GEO audits (seo-audit, geo-audit), runtime performance profiling (performance-audit), or React render-performance rules (vercel:react-best-practices).
---

# Web UI Review

Static, code-level review of UI files against a fixed checklist. Output is a terse list of `file:line - problem` lines, grouped by file. It complements automated axe/Playwright runs: this catches what a rendered scan cannot (missing keyboard handlers, `transition: all`, hardcoded date formats, paste blocking).

Rules are written offline in this skill. Do not fetch rules from the network.

## Procedure

1. Resolve the target: a file, glob, or directory the user named. If none given, ask. For "my site", default to `src/components`, `src/pages` or `src/app` plus global CSS.
2. Read the files. Read global CSS / Tailwind config once (focus, motion, color-scheme rules often live there).
3. Check every section of the checklist below that applies to the file type. Skip sections that cannot apply (no forms → skip Forms).
4. Output findings in the format at the bottom. A file with no findings prints `✓ pass`.
5. Do not edit code unless asked. If asked to fix, fix in a feature branch and re-run the review.

## Checklist

### Accessibility
- Icon-only buttons have `aria-label`; decorative icons have `aria-hidden="true"`.
- Form controls have a `<label>` (or `aria-label`).
- Actions are `<button>`, navigation is `<a>`/`<Link>`. Flag `<div onClick>`, `<span onClick>`, and inline `onClick` navigation.
- Anything interactive via mouse has keyboard handling.
- Images have `alt` (`alt=""` when decorative).
- Async status (toasts, validation) uses `aria-live="polite"`.
- Semantic HTML before ARIA. One `<h1>`, headings in order, a skip-to-content link, `scroll-margin-top` on anchored headings.
- Video/audio: captions or transcript, keyboard-operable controls.

### Focus
- Visible focus on every interactive element (`focus-visible:ring-*` or equivalent).
- Never `outline: none` / `outline-none` without a replacement.
- Prefer `:focus-visible` over `:focus`; `:focus-within` for compound controls.
- Sticky headers/footers must not cover the focused element.

### Forms
- Inputs have a meaningful `name` and `autocomplete`; correct `type` and `inputmode` (`email`, `tel`, `url`, `numeric`).
- Never block paste (`onPaste` + `preventDefault`).
- Labels are clickable (`htmlFor` or wrapping). Checkbox/radio label and control share one hit target.
- Submit stays enabled until the request starts, then shows a spinner/pending text.
- Errors inline beside the field; focus moves to the first error on submit.
- `spellCheck={false}` on emails, codes, usernames.
- Unsaved-changes guard (`beforeunload` or router blocker) on long forms.
- Placeholders show an example pattern, ending in `…`.

### Animation
- Honor `prefers-reduced-motion` (reduced variant or disabled).
- Animate `transform` / `opacity` only.
- Never `transition: all` (Tailwind `transition-all` counts) — list properties.
- Correct `transform-origin`; for SVG, transform a `<g>` with `transform-box: fill-box`.
- Animations are interruptible by user input.
- Autoplay motion longer than 5s needs pause/stop; muted decorative loops stop under reduced motion.

### Typography
- `…` not `...`; curly quotes in prose; non-breaking spaces in `10&nbsp;MB`, `⌘&nbsp;K`.
- Loading text ends in `…` ("Saving…").
- `font-variant-numeric: tabular-nums` (`tabular-nums`) for number columns.
- `text-wrap: balance` / `text-pretty` on headings.

### Content handling
- Long text is handled: `truncate`, `line-clamp-*`, or `break-words`; flex children that truncate need `min-w-0`.
- Empty strings/arrays render a designed empty state, not broken UI.
- Consider short, average and very long user-generated content.

### Images
- `<img>` has explicit `width`/`height` (or aspect-ratio) to prevent CLS.
- Below the fold: `loading="lazy"`. Hero/LCP image: `fetchpriority="high"` (or `priority` in `next/image`) and never lazy.
- Prefer `<video autoplay muted loop playsinline>` over animated GIF, with a still fallback.

### Performance (UI-level)
- Lists over ~50 items: virtualize or `content-visibility: auto`.
- No layout reads during render (`getBoundingClientRect`, `offsetHeight`, `scrollTop`); batch DOM reads/writes.
- Controlled inputs must be cheap per keystroke.
- `<link rel="preconnect">` for CDN/asset origins; preload critical fonts with `font-display: swap`.

### Navigation and state
- URL reflects shareable state (filters, tabs, pagination, search).
- Links are real anchors (Cmd/Ctrl-click and middle-click work).
- Destructive actions need confirmation or an undo window.

### Touch and interaction
- `touch-action: manipulation` on tappable controls; set `-webkit-tap-highlight-color` deliberately.
- `overscroll-behavior: contain` in modals, drawers, sheets.
- While dragging: disable text selection, mark dragged element `inert`.
- Drag/swipe/pinch gestures have tap/click and keyboard alternatives.
- `autoFocus` only for one primary desktop input.

### Safe areas and layout
- Full-bleed layouts use `env(safe-area-inset-*)`.
- No accidental horizontal scroll; prefer flex/grid over JS measurement.

### Dark mode and theming
- `color-scheme: dark` on `<html>` for dark themes; `<meta name="theme-color">` matches the background.
- Native `<select>` has explicit `background-color` and `color`.

### Locale
- Dates/numbers/currency via `Intl.DateTimeFormat` / `Intl.NumberFormat`, not hardcoded formats.
- Language from `Accept-Language` / `navigator.languages`, not IP.
- `translate="no"` on brand names and code tokens.

### Hydration (Next.js / SSR)
- Inputs with `value` have `onChange` (or use `defaultValue`).
- Date/time/random rendering guarded against server/client mismatch.
- `suppressHydrationWarning` only where truly needed.

### Interactive states and copy
- Buttons/links have hover feedback; hover/active/focus are more prominent than rest.
- Specific labels ("Save API key", not "Continue"); error messages include the fix; active voice; numerals for counts.
- Match the project's own copy conventions over these defaults (check CLAUDE.md/AGENTS.md).

## Always flag (anti-pattern list)
`user-scalable=no` or `maximum-scale=1` · paste blocked · `transition: all` · `outline-none` with no replacement · `<div>/<span>` click handlers · images without dimensions · big `.map()` without virtualization · unlabeled inputs · icon buttons without `aria-label` · hardcoded date/number formats · unjustified `autoFocus` · animated GIF · gesture-only actions.

## Project notes (common stacks)
- Tailwind v3 vs v4: class names for the checks above are the same; `transition-all` and `outline-none` are the usual offenders (in v4 `outline-none` is renamed `outline-hidden`; plain `outline-none` removes the outline entirely).
- A project that already runs Playwright + axe: report only what axe cannot see; do not duplicate its color-contrast results.
- A CRA / client-only project has no SSR: skip the Hydration section.

## Output format
Group by file, `file:line` so editors can click through. State issue and location only; add a fix hint only when non-obvious. No preamble.

```text
## src/components/Button.tsx
src/components/Button.tsx:42 - icon button missing aria-label
src/components/Button.tsx:55 - transition-all → list properties
## src/components/Modal.tsx
src/components/Modal.tsx:12 - missing overscroll-behavior: contain
## src/components/Card.tsx
✓ pass
```

## Quick reference

| User says | Do |
|-----------|----|
| "review my UI / audit this component" | Read files, run full checklist, terse output |
| "just check accessibility" | Accessibility + Focus + Forms + Animation(reduced motion) only |
| "pre-launch pass" | Full checklist on pages + global CSS, then suggest axe run |
| "fix what you found" | Branch, fix, re-run review, open PR (never merge) |
| "does the design look good?" | Not this skill — use frontend-design |
