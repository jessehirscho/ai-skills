# Pre-delivery UI checklist (web)

Run before reporting UI work as done. Tick only what you verified, not what you assumed. Rewritten from the upstream guideline set; extend with `scripts/search.py "<topic>" --domain ux`.

## Accessibility (critical)
- [ ] Body text ≥ 4.5:1, large text and meaningful icons/borders ≥ 3:1, in both light and dark themes
- [ ] Every interactive element reachable by keyboard, with a visible focus indicator not hidden by sticky headers
- [ ] Icon-only buttons have an accessible name; decorative icons are `aria-hidden`
- [ ] Inputs have visible `<label>`s; errors are associated (`aria-describedby`) and not colour-only
- [ ] Modals trap focus, close on Esc, return focus to the trigger
- [ ] Heading order is sequential; one `<h1>`; landmarks present
- [ ] Meaningful images have alt text; decorative ones `alt=""`

## Interaction
- [ ] Touch targets ≥ 44×44px with ≥ 8px between them
- [ ] Buttons show hover, active, focus, disabled and loading states; async actions disable to prevent double submit
- [ ] Nothing important is hover-only
- [ ] Destructive actions confirm or offer undo

## Layout and responsive
- [ ] Checked at 375px, 768px, 1280px; no horizontal scroll; viewport meta present, zoom not disabled
- [ ] Images and embeds reserve space (width/height or aspect-ratio) so CLS stays < 0.1
- [ ] Line length 60–75 characters for prose; spacing follows one scale (4/8px rhythm)
- [ ] Long strings and empty/loading/error states don't break layout

## Type and colour
- [ ] ≤ 2 font families, ≤ 3–4 weights, loaded with `next/font` or `font-display: swap`
- [ ] Colours come from tokens (CSS variables / Tailwind theme), no raw hex in components
- [ ] Dark mode checked separately, not just inverted

## Motion
- [ ] Durations 150–300ms for UI feedback, longer only for large transitions; transform/opacity only
- [ ] `prefers-reduced-motion: reduce` removes non-essential motion and shows the end state
- [ ] Exit animations are shorter than enter animations

## Forms
- [ ] Validate on blur or submit, not on every keystroke; keep the user's input after an error
- [ ] Correct `type`, `inputmode`, `autocomplete` attributes
- [ ] Submit button states: idle, submitting, success, failure with retry
