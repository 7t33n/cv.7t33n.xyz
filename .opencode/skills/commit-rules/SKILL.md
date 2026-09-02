---
name: commit-rules
description: MUST USE before any git commit, stage, push, or commit-message work in this repo. Project-specific commit conventions derived from repo history: verification gate (typecheck+eslint+build), conventional-commit message format, staging discipline, atomicity. Triggers on 'commit', 'stage', 'commit message', 'amend', 'prepare a commit', 'fix failed commit'.
---

# Commit Rules — cv.7t33n.xyz

## Hard gates

- NEVER commit/stage/push without an explicit user request in the current turn
- NEVER amend, rebase, force-push, or create empty commits unless the user asked
- If hooks reject a commit: fix the cause, create a NEW commit — do not amend the failed one

## Before every commit

No tests exist in this repo — the build IS the behavioral gate:

```bash
bun run typecheck && bun run eslint && bun run build
```

All three must pass. The build self-validates via the brotli first-packet budget (fails over 14KB/page).

## Message format

`type: lowercase imperative summary`

- Types used in this repo: `feat:`, `fix:`, `refactor:` (+ `docs:`, `chore:` where apt)
- Subject-only — no scope suffix, no body, no trailing period, ≤72 chars
- Derived from full repo history; examples:
  - `feat: add brotli compression post-build step with first-packet budget check`
  - `fix: remove blog link and project entry`
  - `refactor: replace postcss/cssnano with lightningcss`

## Staging discipline

- Stage files explicitly by path; NEVER `git add -A` / `git add .` / stage unrelated diffs
- NEVER commit: `dist/` output, `.omo/`, `.codegraph`, secrets, `bun.lock` churn unrelated to dependency changes

## Atomicity

One logical change per commit. Content edits (`content/`, `public/`) go in separate commits from engine changes (`build/`).
