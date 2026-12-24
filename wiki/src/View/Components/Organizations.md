---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, view]
---

# View.Components.Organizations

Source: `src/View/Components/Organizations.pudu`

Organizations as tiles, as a summary line, and as suggestions while typing.

## Interface

- `fn grid(cards: &Array[Registry.OrganizationCard]) -> H.Node`.
- `fn summary(card: &Registry.OrganizationCard) -> Str` - breaches, incidents, provided and affected cases, most relevant first.
- `fn suggestions(cards: &Array[Registry.OrganizationCard]) -> H.Node`.

## Depends on

- [[src/Domain/Registry]] · [[src/Utils/Numbers]] · [[src/View/Components/Parts]] · [[src/View/Links]]
- Standard library and packages: Std.Html.Build.

## Invariants

- An organization without a logo shows its initials.

## Referenced by

[[src/View/Pages/Organizations]] · [[src/Web/Handlers]] · [[src/_MOC]]
