---
name: plain-ui-copy
description: Use when writing or editing website and interface text in English — hero headlines, landing page sections, portfolio blurbs, product descriptions, buttons, nav labels, form labels, error messages, empty states — or when copy reads like AI wrote it ("seamless", "unlock", "Join thousands", "Not just X, it's Y"). Ban list, plain-language rules and a fix for each tell. Not for SEO/GEO optimisation (seo-audit, geo-audit), long-form articles, or visual design (anti-slop-ui, frontend-design).
---

# Plain UI copy

Copy that names the thing, states one fact the picture can't, and tells people what happens next. Model-written copy fails by being safe and interchangeable; the cure is specifics from the brief, never from style rules.

## Process

1. **Collect facts** from the user: what it is, who for, price/terms, hours, location, proof they actually have. If a fact is missing, write `[NEED: price]` in the draft and list it; never invent it.
2. **Draft the hero** so a stranger gets it in 3 seconds: name the subject, add one fact the image doesn't show, at most one short paragraph. Keep any wording the client approved.
3. **Move detail down**: prices go beside the terms where people choose; measurements go into the full demo; required facts and credits stay visible.
4. **Lint by eye** against the tells below. A single tell proves little; clusters are the signal.
5. **Read each label alone**: "Send" must send, "Book a table" must book a table.

## Language rules

- Plain English, familiar verbs, short sentences. Say "has", not "boasts"; "is", not "serves as".
- One new fact or decision per section.
- Buttons: 2-4 words, verb + object ("Book a visit", "Download invoice"). Put price or count outside the label unless it changes the action.
- Errors: say what happened, the smallest fix, and what is unknown. Never imply success you didn't verify. The retry button names the affected item.
- Empty states: say what goes here and how to add it.
- Forms: label above the field; limits next to the action; no placeholder-as-label.
- Dates, counts, totals: check them against the source; say who/when/where/price terms in summaries.
- Demos and samples are labelled as samples. Scripted chat demos match whole questions and offer an example for unknown wording.

## The tells (ban = one is enough; cap = fine once)

| Class | Examples | Fix |
|-------|----------|-----|
| Ban words | delve, tapestry, realm, embark, beacon, multifaceted, myriad, plethora, meticulous, seamless, effortless, cutting-edge, revolutionary, transformative, holistic, world-class, game-changer, state-of-the-art, bespoke (unless tailoring), leverage, unlock, unleash, empower, harness, elevate, reimagine, powerful, robust, nestled | Replace with the fact it stands in for (the setup steps, the failure case, the figure) |
| Cap words | innovative, streamlined, curated, high-quality, hassle-free | Only where literal |
| Stock lines | "In today's fast-paced world", "Unlock the power of", "The future of X is here", "Say goodbye to", "Whether you're A or B", "Join thousands of", "Trusted by teams worldwide", "Ready to transform your X?", "X made simple", "at your fingertips", "It's not just X, it's Y", "Here's the thing" | Say what it does, for whom |
| Residue | "Certainly!", lorem ipsum, `{{token}}`, `[Company Name]`, markdown asterisks on the page, stale © year, "Sarah J., Marketing Manager" | Remove; never ship a placeholder |
| Shapes | -ing riders (", ensuring a smooth start"); "The result? Three hours back."; colon reveals | Two plain sentences |
| Punctuation | em dashes everywhere, exclamation marks, emoji bullets, typed arrows after every link | Commas, full stops, plain bullets |
| Dead metaphors | landscape, ecosystem, journey, hub, "in the heart of", "where X meets Y" | Name the street, the tool, the thing |
| Invented specifics | "6:12 a.m. from Room 9", "38% fewer re-runs" | Only the brief's details |
| Stat strip | 3-4 figures over one-word labels | Each number inside the sentence it proves |
| Two-fragment headings | "Twelve rooms. Three ways to stay." | A name, a claim, a verb with its object, or the customer's words |
| Withheld facts | "Price on request" on a page that shows none | Give the price, or mark it for the client to fill and report it |
| House voice | same warm, wry tone for every client | Pick a register per client (blunt trade, gentle clinic, dry engineer) |

## Pitfalls

- Banning a word and getting its nearest synonym. Replace with a fact.
- Inventing proof, testimonials, urgency, timings or requirements.
- Guessing causes ("so", "because") not in the source — check each.
- Rounding twice; round once from raw counts. Check the denominator when counts and rates diverge.

## Quick reference

| Task | Do |
|------|----|
| Hero | Subject + one fact + next action |
| Button | Verb + object, 2-4 words |
| Error | What happened, smallest fix, what's unknown |
| Missing fact | `[NEED: x]`, list it, never invent |
| Review | Walk the tells table; fix clusters |
| Visual problem | anti-slop-ui |

Tells list adapted from the MIT-licensed Leonxlnx/taste-skill (taste-copywriting, copy-tells); text rewritten.
