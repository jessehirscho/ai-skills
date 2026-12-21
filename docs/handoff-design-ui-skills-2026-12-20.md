# Handoff: design & frontend UI skills batch (2026-12-20)

## What was done this session
- Five open-source skill repos were security-reviewed. Each was cloned with `--depth 1` into an isolated scratch dir and read only; nothing was installed, built or run.
  - arvindrk/extract-design-system
  - nextlevelbuilder/ui-ux-pro-max-skill
  - vercel-labs/agent-skills
  - meta/astryx
  - Leonxlnx/taste-skill
- Eight skills were rewritten from that review and added on branch `feature/design-ui-skills-batch` (PR #9): `anti-slop-ui`, `plain-ui-copy`, `ui-design-database`, `site-design-tokens`, `design-token-audit`, `web-ui-review`, `react-composition-patterns`, `react-view-transitions`. A README section was added for them.
- The same eight folders were copied into `~/.claude/skills/` for global use. A new session listed all eight.
- Risky behaviour was removed, not ported:
  - runtime fetching of remote rule files (vercel-labs writing-guidelines)
  - unpinned `npx` / Playwright installs and a third-party crawler (extract-design-system)
  - scripts that read `~/.claude/.env` and sent API keys to third-party image APIs, plus an npm installer with `rm -rf` and `GITHUB_TOKEN` use (ui-ux-pro-max)
  - a Stop hook that ran a script after every turn, plus headless Chrome tooling (taste-skill)
- Decided against:
  - Installing astryx as a plugin: it is a pointer to Meta's StyleX design system, which these projects don't use.
  - vercel-labs `react-best-practices`, `deploy-to-vercel` and `vercel-cli-with-tokens`: the installed Vercel plugin already covers them.
  - `vercel-optimize`: overlaps `performance-audit`.
  - `react-native-skills`: no React Native work.
  - `writing-guidelines`: it fetches its rules remotely at runtime.
- Fixes made during review:
  - Private project names and personal names were removed from all skill text.
  - Token auditing now lives only in `design-token-audit`.
  - Its grep commands were changed from `grep ... $FILES` to `changed | xargs grep ...`, because zsh does not word-split `$FILES` and the old form returned 0 hits. With xargs they returned 403 colour hits on a real Tailwind v4 project.
- Tests that were run:
  - `python3 -I skills/ui-design-database/scripts/search.py --help`
  - The subagent ran `search.py` with `--domain product`, `--domain style` and `--stack shadcn`.
  - The subagent ran `extract-tokens.js` against example.com and got valid JSON.
  - A frontmatter YAML parse of all eight SKILL.md files.

## What to re-check, not take on faith
- The security verdicts came from subagents that **sampled** the large repos instead of reading every file. That covers about 430 .mjs scripts in taste-skill and a 700 KB lockfile in astryx. None of that code was carried over, but the "no malicious behaviour" claims about the originals are partial.
- `ui-design-database/data/*.csv` is upstream data, trimmed. It was grep-scanned for injection text, URLs and zero-width characters, not read row by row.
- Version claims in `react-view-transitions`: `<ViewTransition>` stable in React 19.3, and `transitionTypes` in Next.js 16.2. They come from the source repo and were not checked against the React or Next docs.
- `web-ui-review`'s Tailwind v4 `outline-none` / `outline-hidden` note was written from memory.
- Dispatch behaviour (does the right skill fire for the right prompt?) has not been tested. Run the PR test plan.

## What could be done next in the immediate next session
- Work through the PR #9 test plan, then merge it yourself.
- Run `design-token-audit` on a real UI branch to exercise its whole flow, not just the greps.
- Check the React and Next version claims above against official docs.

## What could be done in future sessions
- Run the `prompt-eval` skill on the eight descriptions to tune dispatch, especially `anti-slop-ui` vs `frontend-design` and `web-ui-review` vs `design-token-audit`.
- Revisit astryx only if a project adopts it, and then install it project-scoped with a pinned version.
- Consider a small installer or sync script so the repo and `~/.claude/skills/` stay in step instead of being copied by hand.
