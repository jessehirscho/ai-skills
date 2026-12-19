---
name: react-view-transitions
description: Use when adding page transitions, shared-element morphs, list-reorder or enter/exit animations to a React 19 or Next.js App Router app using the native View Transition API — React's `<ViewTransition>` component, `addTransitionType`, `startViewTransition`, `::view-transition-*` CSS. Triggers on "animate route changes", "page transition", "shared element / hero morph", "animate list reorder", "directional back/forward animation", "view transitions". Not for generic CSS animation, Framer Motion/GSAP, scroll-driven effects, or React Native.
---

# React View Transitions

Declare *what* animates with `<ViewTransition>`, trigger *when* with a React Transition (`startTransition`, `useDeferredValue`, `Suspense`), control *how* with CSS classes. Browsers without support skip the animation and still update.

## Preconditions (check before writing code)

1. React version: `ViewTransition` / `addTransitionType` are stable from **React 19.3**. Next.js App Router ships its own React, so no extra install. Confirm with `node -p "require('react/package.json').version"` (and `node -p "require('next/package.json').version"` for Next.js). Do not install `react@canary` into a Next.js app. Verify against react.dev for the installed version; APIs here were current when this skill was written (2026-12).
   - React >= 19.3: supported.
   - React 19.0-19.2: upgrade React first, or use react-router's `viewTransition` prop on `<Link>`/`<NavLink>` for plain route fades.
   - React 18: not supported by this API (use the react-router `viewTransition` fallback if applicable).
2. Browsers: Chromium 125+, Firefox 144+, Safari 18.2+. Treat animation as progressive enhancement.
3. Only a React Transition activates a `<ViewTransition>`. A plain `setState` never animates; `flushSync` skips animation.

## Core API

```tsx
import { ViewTransition, startTransition, addTransitionType } from 'react'

<ViewTransition enter="fade-in" exit="fade-out" default="none">
  <Panel />
</ViewTransition>
```

- Props accept `"auto"` (browser cross-fade), `"none"`, a CSS class name, or `{ [transitionType]: value, default: value }`.
- Triggers: **enter** (inserted), **exit** (removed), **update** (DOM inside changed or it moved/resized), **share** (same `name` unmounts in one place and mounts in another).
- Never call `document.startViewTransition` yourself in a React tree.
- **Placement:** `<ViewTransition>` must come *before* any DOM node in the subtree (`<ViewTransition><div/></ViewTransition>` works; `<div><ViewTransition>…` suppresses enter/exit).
- **`default="none"`** on named and page-level VTs, otherwise every Suspense resolve and revalidation cross-fades. Note it also disables `update` and `share` unless you set them explicitly.

## Which pattern, in order

| Priority | Pattern | Use for |
|----------|---------|---------|
| 1 | Shared element (`name="hero-${id}"`) | list → detail image/title morph |
| 2 | Suspense reveal | skeleton → content |
| 3 | List identity (`key` per item) | reorder/filter/sort |
| 4 | Enter/exit | conditional panels, toasts |
| 5 | Route change | page-level direction |

Only add a VT if you can say what spatial or identity relationship it communicates. Directional slides for hierarchical navigation (list → detail) only; tabs and other lateral nav get a fade or nothing.

## Recipes

Directional navigation (type-keyed):

```tsx
<ViewTransition
  enter={{ 'nav-forward': 'slide-from-right', 'nav-back': 'slide-from-left', default: 'none' }}
  exit={{ 'nav-forward': 'slide-to-left', 'nav-back': 'slide-to-right', default: 'none' }}
  default="none"
>
  <Page />
</ViewTransition>

startTransition(() => { addTransitionType('nav-forward'); router.push('/work/1') })
```

- Next.js 16.2+: `<Link href="/work/1" transitionTypes={['nav-forward']}>` replaces the manual pattern (check `grep -r transitionTypes node_modules/next/dist/`).
- `router.back()` and browser back/forward carry **no** types, so typed slides fall back to `default`; untyped morphs still play.
- Put page-level VTs in page components, not in a layout wrapping `{children}` (nested-as-one-unit VTs do not fire their own enter/exit).

Shared element (names must be unique and mounted once at a time):

```tsx
<ViewTransition name={`project-${p.id}`} share="morph"><img src={p.thumb} alt="" /></ViewTransition>
```

If a morph never fires: `default="none"` with no explicit `share`, or a type-keyed `share` on a link that does not add the type.

List reorder: wrap each item `<ViewTransition key={item.id}>`, trigger the change inside `startTransition`, no wrapper `<div>` between list and VT.

Suspense reveal (types are not available here, use plain strings):

```tsx
<Suspense fallback={<ViewTransition exit="slide-down"><Skeleton /></ViewTransition>}>
  <ViewTransition enter="slide-up" default="none"><Content /></ViewTransition>
</Suspense>
```

Content that must be ready for a morph needs prefetching (`<Link prefetch>`); test in a production build, since dev does not prefetch.

## CSS (global stylesheet)

```css
::view-transition-old(.slide-to-left)   { animation: 250ms ease-in  both slide-out-left; }
::view-transition-new(.slide-from-right){ animation: 250ms ease-out both slide-in-right; }
@keyframes slide-out-left  { to   { transform: translateX(-24px); opacity: 0; } }
@keyframes slide-in-right  { from { transform: translateX(24px);  opacity: 0; } }

@media (prefers-reduced-motion: reduce) {
  ::view-transition-group(*), ::view-transition-old(*), ::view-transition-new(*) {
    animation: none !important;
  }
}
```

The reduced-motion block is mandatory (also required by the web-ui-review checklist). Keep durations 150–300ms.

## Pitfalls

- Naming an interactive element (popover, menu) makes it skip hit-testing during the transition; portal named popovers.
- Changing `key` on a VT that wraps `<Suspense>` remounts and refetches.
- Scrolling stalls while a transition runs; keep reveals short.
- Verify by running the app and clicking through forward, back, and a cold load. Test with reduced motion enabled in devtools.

## Implementation workflow

1. Audit routes/components: list candidates per the priority table.
2. Add global CSS (recipes + reduced motion).
3. Add VTs with `default="none"`; wire types to links/navigations.
4. Test forward/back/direct-load, slow network, reduced motion, an unsupported browser.
5. Branch and PR with a test plan naming each route pair.

## Quick reference

| Goal | Tool |
|------|------|
| Fade a conditional panel | `<ViewTransition enter="fade-in" exit="fade-out" default="none">` |
| List → detail morph | matching `name` on both sides + `share` |
| Forward/back slide | `addTransitionType` / `transitionTypes` + type-keyed maps |
| Animate list reorder | `key` on each VT, update in `startTransition` |
| Skeleton → content | string `enter`/`exit` on Suspense children |
| Plain route fade, no React 19.3 | react-router `viewTransition` prop |
| Accessibility | `prefers-reduced-motion` block, always |
