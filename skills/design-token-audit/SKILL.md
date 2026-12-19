---
name: design-token-audit
description: Use when finishing UI page/component work that may contain one-off values, or when the user asks to "audit design tokens", "find hardcoded colors/spacing", "make this use the theme", or "clean up inline styles" — scans changed files for hardcoded hex/rgb/px values, raw divs/spans standing in for existing components, ad-hoc CSS, and off-scale Tailwind arbitrary values, then replaces them with the project's tokens or shared components (Tailwind v3/v4 theme variables, shadcn CSS variables, cva components). Not for visual redesign (use frontend-design), pulling tokens from a reference website (use site-design-tokens), SEO, or accessibility audits.
---

# Design Token Audit

Pre-delivery pass that makes new UI use the project's existing tokens and components instead of one-off values. It exists because pages built fast drift: a `#0c8aa4` pasted into JSX, a `style={{padding: 13}}`, a `<div onClick>` where a `Button` already exists. Run it on the files you changed, not the whole repo.

## 1. Find the source of truth first

Do not guess token names. Read them from the project:

| Stack | Where tokens live | Components live |
|---|---|---|
| Tailwind v4 + shadcn | `src/index.css` `@theme { --primary: ... }` | `src/components/ui/` |
| Tailwind v3 | `tailwind.config.js` `theme.extend` | `src/components/` |
| Plain CSS / CRA | `:root { --x }` in the main stylesheet | `src/components/` |
| Next.js App Router | global CSS variables / Tailwind config, whichever exists | `src/components/` |

```bash
# list defined tokens (adjust the file)
grep -nE '^\s*--[a-z0-9-]+:' src/index.css
ls src/components/ui 2>/dev/null
```

If the project has no token for a value you need (e.g. a second accent), add the token once, then use it. Never inline the value.

## 2. Scan the changed files

```bash
# changed UI files; piping through xargs works in both bash and zsh (zsh does not word-split $VARS)
changed() { git diff --name-only --diff-filter=d origin/main...HEAD -- '*.tsx' '*.jsx' '*.css'; }

# hardcoded colors (allow them only inside the token definition file)
changed | xargs grep -nE '#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(|oklch\('

# inline style objects and pixel literals
changed | xargs grep -nE 'style=\{\{|[^0-9.-][0-9]+px'

# Tailwind arbitrary values (off-scale escape hatches)
changed | xargs grep -nE '(\[[#0-9][^]]*\])' | grep -E 'className|class='

# raw elements that usually have a component already
changed | xargs grep -nE '<(button|input|select|textarea|a) ' | grep -v 'components/ui'
changed | xargs grep -nE '<div[^>]*onClick'
```

Every hit gets one of three outcomes: **replace**, **justify** (keep, with a short comment), or **add a token**.

## 3. Replacement rules

- **Color**: use the semantic token (`bg-primary`, `text-muted-foreground`, `border-border`, or `var(--primary)`), not the raw value. Pick by role (primary, muted, destructive), not by what it looks like.
- **Spacing / size**: use the scale (`p-4`, `gap-6`), not `p-[13px]`. If the design truly needs 13px, it is probably 12 or 14.
- **Radius / shadow**: `rounded-md` or `var(--radius)`, never a fresh `border-radius: 7px`.
- **Interactive elements**: `<button>`, `<a>`, `<input>` go through the project's `Button`, `Input` etc. A clickable `<div>` becomes a real button (keyboard + role come free).
- **Variants**: if a component needs a new look, add a `cva` variant to the existing component rather than a one-off `className` string at the call site.
- **Dark mode**: if the project defines dark tokens, a replaced color must resolve in both modes; check there is no `text-white` or `bg-[#fff]` left over.
- **Hover**: wrap `:hover` styles so touch devices do not stick (`@media (hover: hover)` or Tailwind's `hover:` which v4 already gates).
- **Imported `.css` / `@apply`** in a Tailwind project: move the styling into the component's classes.

Allowed exceptions: SVG brand assets, chart series colors passed to Recharts (still prefer a token array), the token definition file itself, and third-party embed styles.

## 4. Verify and report

```bash
pnpm lint && pnpm build   # or npm run build; use the project's own scripts
```

Re-run the section 2 greps; remaining hits should each be on the justified list. End with a short table in the PR description:

| File | Hit | Outcome |
|---|---|---|
| `src/pages/Contact.jsx:42` | `#0c8aa4` | replaced with `text-primary` |
| `src/pages/Contact.jsx:58` | `p-[13px]` | replaced with `p-3` |
| `src/components/Chart.jsx:12` | series colors | kept, commented |

## Quick reference

| Task | Command / action |
|---|---|
| List tokens | `grep -nE '^\s*--[a-z0-9-]+:' src/index.css` |
| Changed UI files | `changed` (defined in section 2) |
| Hardcoded colors | `changed \| xargs grep -nE '#[0-9a-fA-F]{3,8}\b\|rgba?\('` |
| Arbitrary Tailwind values | `changed \| xargs grep -nE '\[[#0-9][^]]*\]'` |
| Clickable div | replace with `Button` / `<button>` |
| Missing token | add to `@theme` / `:root` once, then reference it |
| Final gate | lint + build, re-run greps, table in PR |
