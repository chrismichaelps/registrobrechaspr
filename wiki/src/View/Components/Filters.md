---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, view]
---

# View.Components.Filters

Source: `src/View/Components/Filters.pudu`

The search field and filter bar as a plain form that works without scripts.

## Interface

- `fn search(value: Str, hint: Str) -> H.Node` - the search field.
- `fn menu(name, title, chosen: Str, choices: &Array[Case.Choice]) -> H.Node`.
- `fn repeated(chosen: Bool) -> H.Node` - the more-than-one-breach checkbox.
- `fn cases(action: Str, asked: &Filters.Cases, choices: &Case.Choices) -> H.Node`.
- `fn total(count: Int, one: Str, many: Str) -> Str` - counts stop at a thousand.

## Depends on

- [[src/Constants/Limits]] · [[src/Constants/Routes]] · [[src/Domain/Case]] · [[src/Domain/Filters]] · [[src/Utils/Numbers]] · [[src/View/Components/Icons]]
- Standard library and packages: Std.Html.Build.

## Invariants

- The risk filter appears only for breaches.

## Referenced by

[[src/View/Pages/Cases]] · [[src/View/Pages/Home]] · [[src/View/Pages/Organizations]] · [[src/_MOC]]
