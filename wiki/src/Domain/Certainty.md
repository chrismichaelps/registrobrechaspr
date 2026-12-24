---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, domain]
---

# Domain.Certainty

Source: `src/Domain/Certainty.pudu`

What each kind of certainty means to a reader.

## Interface

- `type Certainty = { label, meaning, tone: Str }`.
- `fn of(kind: Str) -> Certainty` - confirmed, reported, disputed, or possible.

## Depends on

- Nothing inside `src/`.

## Invariants

- An unknown kind reads as `Posible`, the most cautious label.

## Referenced by

[[src/View/Components/Parts]] · [[src/View/Pages/CaseDetail]] · [[src/View/Pages/Texts]] · [[src/_MOC]]
