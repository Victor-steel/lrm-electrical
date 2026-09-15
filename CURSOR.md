# CURSOR.md — LRM Electrical Solutions

How to work on this mock in Cursor.

## Design source of truth

Read [`DESIGN.md`](./DESIGN.md) before any UI change.

## Cursor rule

Project rule (auto-applies for `mocks/lrm-electrical/**`):

`.cursor/rules/lrm-electrical.mdc`

## Karpathy guidelines

1. **Think Before Coding** — Don't assume. Don't hide confusion. Surface tradeoffs.
2. **Simplicity First** — Minimum code that solves the problem. Nothing speculative.
3. **Surgical Changes** — Touch only what you must. Clean up only your own mess.
4. **Goal-Driven Execution** — Define success criteria. Loop until verified.
5. **Know When It's Working** — Small on-request diffs; questions before wrong assumptions.

Full wording lives in `.cursor/rules/lrm-electrical.mdc`.

## Primary files

- `index.html` — site mock
- `privacy.html` — privacy note
- `css/site.css` — tokens + layout
- `js/site.js` — nav, quote mailto, reveals
- `assets/logo.png` — circular badge (circuit in the R)
- `DESIGN.md` — tokens + structure
