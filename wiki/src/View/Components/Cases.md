---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, view]
---

# View.Components.Cases

Source: `src/View/Components/Cases.pudu`

Cases as rows and as large cards.

## Interface

- `fn list(cards: &Array[Case.Card]) -> H.Node`, `fn row(card: &Case.Card) -> H.Node`, `fn feature(card: &Case.Card) -> H.Node`.

## Depends on

- [[src/Domain/Advice]] · [[src/Domain/Case]] · [[src/Utils/Dates]] · [[src/Utils/Numbers]] · [[src/View/Components/Icons]] · [[src/View/Components/Parts]] · [[src/View/Links]]
- Standard library and packages: Std.Html.Build.

## Invariants

- An unknown count of people is said, never shown as zero.
- A breach shows its risk; an incident shows its certainty.

## Referenced by

[[src/View/Pages/CaseDetail]] · [[src/View/Pages/Cases]] · [[src/View/Pages/Home]] · [[src/View/Pages/Organizations]] · [[src/View/Pages/Reports]] · [[src/_MOC]]
