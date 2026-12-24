---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, domain]
---

# Domain.Advice

Source: `src/Domain/Advice.pudu`

The icon, the danger, the next step, and the guide for each kind of exposed data.

## Interface

- `type Advice = { icon, danger, step, guide: Str }`.
- `fn of(kind: Str) -> Advice` - the advice for a kind of data.

## Depends on

- Nothing inside `src/`.

## Invariants

- A kind with no entry gets the general advice (icon `user`, guide `phishing`).

## Referenced by

[[src/View/Components/Cases]] · [[src/View/Pages/CaseDetail]] · [[src/_MOC]]
