---
name: anti-slop-ui
description: Use when building, restyling or reviewing a marketing site, landing page, portfolio or dashboard in Tailwind (Vite+React or Next.js) and it looks generic or "AI-made" — purple gradients, card trios, icon-in-tinted-square grids, glow, stat strips, centered-everything heroes. Gives concrete bans, numeric rules and a Playwright review pass, plus Tailwind v4 and shadcn tactics. Use alongside frontend-design (which picks the aesthetic direction); this skill enforces and audits it. Not for SEO, performance or accessibility audits, and not for copywriting (see plain-ui-copy).
---

# Anti-slop UI

`frontend-design` chooses a direction. This skill stops the page sliding back to the template: a ban list, numbers to hit, and a review loop. Run it after a direction exists, and again before calling UI work done.

## 1. Decide before you code (2 minutes)

Write four lines in the PR or scratch notes:
1. **Subject**: the one real thing the page is about (a product screenshot, a photo of the work, a data view, a big word).
2. **Dominant idea**: one thing is largest and brightest in the opening. Everything else is smaller.
3. **Palette source**: take colour from the brand, the photos or the product — not from a default.
4. **Peers**: name 3 sites in the same trade that you will *not* copy but will beat at one thing.

If you cannot write the subject line, you have no hero yet; ask the user.

## 2. The ban list (each is a tell on its own)

| Tell | Do instead |
|------|-----------|
| Purple/indigo-to-pink gradient, neon on dark | One brand hue + neutrals; gradient only from a real source (a photo, light) |
| Glow, blurred coloured blobs behind cards | Flat ground; a tight shadow plus a wide soft one, same direction |
| Three equal feature cards with icon in a tinted square | One large card (2-4x the others) showing the actual product moment |
| Row of 3-4 stats over one-word labels under the hero | Put each number in the sentence it proves |
| Eyebrow label + giant heading + subtitle + two buttons, centred, every section | Vary alignment and scale; left-align body; one section breaks the grid |
| Pill badges ("New", "Beta") everywhere, 01/02/03 numbering | Delete, or say the fact in words |
| Uppercase mono micro-labels, accent-coloured italic words in headings | Plain labels at reading size |
| Emoji or Lucide icon as the only visual in a section | A screenshot, photo, diagram or type-led composition |
| Rounded-2xl + border + shadow-lg on every box | Rows separated by space; a 1px rule only under a table head |
| Opaque grey divider lines | Ink at 8-16% opacity |
| Stock avatars + invented testimonials/logos | Real, or leave the section out and say so |
| "Join thousands", fake counts, fake logos | Never invent proof |

## 3. Numbers that make it look finished

- **Scale contrast**: largest text >= 6x the smallest; use at most 3 sizes in a composition. Display text above 80px: line-height 0.88-0.96, tracking -0.03 to -0.045em.
- **Hero**: legible and the offer clear in 3 seconds. One dominant subject; a lead photo fills >= 60% of its section and is cropped by the frame on two sides; never a strip under 300px tall or a boxed thumbnail beside the text.
- **Sections**: a full landing page has at least 8 distinct sections that each answer a new question; change scale midway.
- **One focal colour** (accent) used 5-8 times on a page; everything else is ink at 3-4 strengths.
- **Radius nesting**: inner radius = outer radius minus the gap. One radius family per site.
- **Product windows** fill 85-100% of their container; phones >= 300x600 at 1440 wide. Shown at a third of the frame = a thumbnail.
- **Data pictures**: label series directly (no legend), one emphasised series at 2.5-3px in the accent, others <2px grey, annotate the one point that matters.
- **Text over photos**: place type where the photo has least detail; no flat veil — one gradient 50-60% to 0, 120-160px deep, under the text only.
- **Phone**: recompose, don't shrink. Check at 375px.

## 4. Tailwind v4 + shadcn tactics (Vite+React / Next.js)

- Put design tokens in `@theme` in the CSS entry (`--color-brand`, `--font-display`, `--radius-*`) and use `bg-brand`, `font-display`. Tailwind v4 has no `tailwind.config.js` by default; Tailwind v3 projects keep tokens in `theme.extend`.
- Replace shadcn's default zinc/slate palette with your tokens in `:root`/`.dark` (`--background`, `--foreground`, `--primary`, `--ring`, `--radius`) before building. Untouched shadcn defaults are the single biggest "AI look".
- shadcn components are source you own: edit `components/ui/*` (button sizes, card padding, radii) rather than overriding with long class strings at each use site. Use `cva` variants for a site-specific button; merge with `cn()` (`clsx` + `tailwind-merge`).
- Don't wrap everything in `Card`. Use plain `<section>` + layout utilities; reach for `Card` only when it holds a real object.
- Fonts: Next.js `next/font` (self-hosted, no layout shift); Vite: `@fontsource-variable/*` or local `@font-face` with `font-display: swap`. One display face + one text face. Skip Inter-only unless the brand is neutral.
- Motion: CSS/`motion-safe:` first. Gate every animation with `motion-reduce:` and make reduced-motion go straight to the end state. Animate the affected object, not decorative blobs. Keep native scroll.
- Images: Next `<Image sizes>` or `<picture>` with a <700px phone crop and its own `object-position`; set it to the subject, never the default centre.
- Contrast and focus: don't let a design tweak remove `focus-visible` rings; text >= 4.5:1 (if the project runs axe in Playwright, keep it green).
- Dark ground: keep within ~5 lightness points of black, 6% grain at most, no coloured glow.

## 5. Review pass (run it; don't eyeball once)

Use Playwright against the dev server, but only if the project already has it installed. `--no-install` makes `npx` fail instead of downloading a package; if it fails, use the browser tools to take the screenshots, and don't install Playwright without asking.

```bash
OUT=$(mktemp -d)   # private temp dir, not a shared fixed /tmp path
npx --no-install playwright screenshot --viewport-size=1440,900 --full-page http://localhost:3000 "$OUT/desktop.png"
npx --no-install playwright screenshot --viewport-size=375,812  --full-page http://localhost:3000 "$OUT/mobile.png"
```

Then, for each view:
1. Crop each visual and judge it alone; then judge what sits between sections (do two sections' beats collide, is a picture stub cut off, is a heading clipped at the viewport edge?).
2. Walk the ban list in section 2. Count hits; fix the worst section first.
3. Write what reads cheap in measurable terms (sizes, shadows, rows, weights); fix only those; look again. After 3-5 rounds stop and do a smaller idea fully.
4. Keyboard-tab the main action; check reduced motion.
5. Compare the weakest view against one of your peers.

## 6. Pitfalls

- Fixing slop with *more* effects. Remove first.
- Keeping the placeholder palette because "the structure is fine".
- Inventing stats, logos, quotes or claims to fill a section.
- Treating a screenshot-only review as a pass: scroll the page too.
- Rewriting a user's existing identity (fonts, brand colour) — respect it, scope the edit.

## Quick reference

| Situation | Action |
|-----------|--------|
| New page, no direction yet | frontend-design first, then section 1 here |
| "Looks like AI made it" | Section 2 ban list, then section 3 numbers |
| shadcn site feels stock | Section 4: tokens in `:root`, edit `components/ui/*` |
| Tailwind v4 vs v3 | v4: `@theme` in CSS; v3: `tailwind.config` `theme.extend` |
| Before PR | Section 5 screenshots at 1440 and 375 |
| Wording is the problem | plain-ui-copy |

Ideas and thresholds adapted from the MIT-licensed Leonxlnx/taste-skill; text rewritten.
