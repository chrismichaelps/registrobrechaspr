---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, domain]
---

# Domain.Tip

Source: `src/Domain/Tip.pudu`

The form a person sends about a possible breach. The text leaves the browser already sealed.

## Interface

- `type Tip = { sealed, trap: Str }` - `sealed` is the closed text (`sello`); `trap` is a field people never see.
- The shape of a sealed text is checked by [[src/Validation/Tip]], not here. This module keeps only the type.

## Depends on

- Nothing inside `src/`.

## Invariants

- The shape check cannot tell what a text says.
- A text that is not sealed is refused by [[src/Validation/Tip]] through `Services.Tips`, so a readable report never reaches the database.
- A filled `trap` is accepted without a trace (see [[src/Services/Tips]]).
- The sealing is described in [[decisions/ADR-0015-reports-closed-in-the-browser]].

## Referenced by

[[src/Api/Registry]] · [[src/Services/Tips]] · [[src/Validation/Tip]] · [[src/View/Pages/Tip]] · [[src/Web/Handlers]] · [[src/_MOC]]
