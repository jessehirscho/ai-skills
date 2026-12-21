# Wiring database results into common stacks

Look up values with `scripts/search.py`, then express them as tokens. Never scatter hex codes through components.

## CSS variables (any stack)
```css
:root {
  --primary: #2563eb;      /* from --domain color: Primary */
  --accent: #ea580c;       /* Accent */
  --background: #f8fafc;   /* Background */
  --foreground: #1e293b;   /* Foreground */
}
.dark { --background: #0b1220; --foreground: #e2e8f0; }
```
Check contrast for every foreground/background pair you actually render, including the accent on its button fill.

## Tailwind v4
```css
@import "tailwindcss";
@theme {
  --color-primary: var(--primary);
  --color-accent: var(--accent);
  --font-heading: "Fraunces", serif;
  --font-body: "Inter", sans-serif;
}
```
For shadcn-style components keep the semantic names (`primary`, `muted`, `ring`, `destructive`) and change only the variable values; do not edit each component.

## Tailwind v3
```js
// tailwind.config.js
theme: { extend: {
  colors: { primary: "var(--primary)", accent: "var(--accent)" },
  fontFamily: { heading: ["Fraunces", "serif"], body: ["Inter", "sans-serif"] },
}}
```

## Fonts
- Next.js: `import { Inter, Fraunces } from "next/font/google"` with `variable: "--font-body"`, then reference the variable in Tailwind/CSS. This self-hosts and avoids a layout-shifting request.
- Vite/CRA: add `<link rel="preconnect">` for fonts.googleapis.com and fonts.gstatic.com plus the stylesheet `<link>` with `display=swap`, or self-host the woff2.
- Use the pairing's heading/body names from `--domain typography` and load only the weights used.

## Headless CMS (e.g. Payload)
Theme values belong in the frontend tokens, not in CMS fields, unless editors must change them. If exposing a colour field, restrict it to a palette select so editors cannot break contrast.

## Verification
- Projects already running Playwright + axe: that run covers contrast and labels; add the new pages to the spec list.
- Others: visual check at 375 / 768 / 1280 and a keyboard-only pass.
