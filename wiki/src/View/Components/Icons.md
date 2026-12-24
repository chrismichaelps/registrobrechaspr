---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, view]
---

# View.Components.Icons

Source: `src/View/Components/Icons.pudu`

Line icons drawn on a 24-pixel grid, by name.

## Interface

- `fn sized(name: Str, size: Int) -> H.Node` - an icon hidden from assistive technology.
- `fn has(name: Str) -> Bool`.

## Depends on

- Nothing inside `src/`.
- Standard library and packages: Std.Html.Build, Std.Option.

## Invariants

- Icons are decorative; the text beside them says the same.
- The set includes access, eye, book, focus, still, hand, and reset, used by the reading panel ([[src/View/Components/Adjustments]]); `reset` draws «Restablecer todo». The letters icon is removed.

## Referenced by

[[src/View/Components/Cases]] · [[src/View/Components/Filters]] · [[src/View/Components/Parts]] · [[src/View/Layout]] · [[src/View/Letter]] · [[src/View/Pages/CaseDetail]] · [[src/View/Pages/Guides]] · [[src/View/Pages/Home]] · [[src/View/Components/Adjustments]] · [[src/View/Pages/Texts]] · [[src/_MOC]]
