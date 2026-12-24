---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, utils]
---

# Utils.Numbers

Source: `src/Utils/Numbers.pudu`

Numbers as a person reads them: grouped digits, short forms, dollars, counted nouns, and percentages.

## Interface

- `fn grouped(value: Int) -> Str` - digits with a comma per group of three.
- `fn short(value: Int) -> Str` - `4.9 M`, `762 mil`, or grouped digits.
- `fn dollars(value: Int) -> Str` - `$3.5 millones` or grouped dollars.
- `fn counted(value: Int, one: Str, many: Str) -> Str` - the count with its noun in the right number.
- `fn percent(part: Int, whole: Int) -> Int` - a share from 0 to 100; zero when the whole is not positive.

## Depends on

- Nothing inside `src/`.

## Invariants

- A percentage with a whole of zero or less is 0.

## Referenced by

[[src/View/Components/Cases]] · [[src/View/Components/Charts]] · [[src/View/Components/Filters]] · [[src/View/Components/Organizations]] · [[src/View/Pages/CaseDetail]] · [[src/View/Pages/Home]] · [[src/View/Pages/Organizations]] · [[src/View/Pages/Reports]] · [[src/_MOC]]
