---
description: LRM Electrical Solutions mock — DESIGN.md, locked brand details, and Karpathy guidelines
globs: mocks/lrm-electrical/**
alwaysApply: false
---

# LRM Electrical Solutions

When editing anything under `mocks/lrm-electrical/`:

## Before UI changes

1. Read `mocks/lrm-electrical/DESIGN.md` and follow its tokens, structure, and do/don’ts.
2. Still follow the project frontend-design skill (`.agents/skills/frontend-design/SKILL.md`).
3. Prefer this client `DESIGN.md` over picking a random brand from `awesome-design-md/`. Do not copy Skies Electrical.

## Locked details (do not invent replacements)

- Business: LRM Electrical Solutions
- Owner: Lewis Mitchinson
- Phone: 07526 371410 / `tel:+447526371410`
- Email: info@lrm-electrical-solutions.co.uk (confirmed; keep exact in mailto)
- Tagline: Power. Precision. Professional.
- Area: Carlisle — Carlisle, Cumbria and South West Scotland
- WhatsApp: `https://wa.me/447526371410`
- Qualified: fully qualified electrician, BS7671 Amendment 3
- Experience: 5+ years
- Call outs: yes
- Free quotes: yes

## Must keep

- Circuit-in-the-R as the running motif (zigzag + nodes), not wallpaper
- Dual surface: earth black (`#07080A`) hero/contact/footer, cool paper (`#F3F5F7`) body
- Live blue `#1C7CC9` from the badge — not Skies cyan
- Square corners on controls; circles only for circuit nodes and the badge
- Outfit display / Source Sans 3 body / IBM Plex Mono circuit labels
- Instant quote form (Name, Phone, Email, What do you need?)
- Spell **Electrical** correctly in visible brand copy
- No people stock, no invented reviews, certificates, or job photos
- Preview photography stays labelled until Lewis’s photos replace it

## Primary files

`mocks/lrm-electrical/index.html`, `css/site.css`, `js/site.js`, `assets/logo.png`.

---

# Karpathy guidelines

Derived from [Andrej Karpathy’s observations](https://x.com/karpathy/status/2015883857489522876) on LLM coding pitfalls (via the common `andrej-karpathy-skills` distillation). Bias toward caution over speed; for trivial tasks, use judgment.

## 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

- State assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them — don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

## 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.
- Ask: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

## 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it — don't delete it.
- Remove imports/variables/functions that *your* changes made unused.
- Don't remove pre-existing dead code unless asked.
- Test: every changed line should trace directly to the user's request.

## 4. Goal-Driven Execution

**Define success criteria. Loop until verified.**

- "Add validation" → write tests for invalid inputs, then make them pass.
- "Fix the bug" → write a test that reproduces it, then make it pass.
- "Refactor X" → ensure tests/checks pass before and after.
- For multi-step work, state a brief plan with a verify step per item.
- Strong criteria let you loop independently; weak ones ("make it work") need clarification.

## 5. Know When It's Working

**Fewer diffs for the wrong reasons. Questions before mistakes.**

These guidelines are working if:
- diffs stay small and on-request,
- fewer rewrites from overcomplication,
- clarifying questions come *before* implementation, not after wrong assumptions.
