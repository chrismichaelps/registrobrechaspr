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
- `fn isSealed(text: Str) -> Bool` - true when the text has the shape of a sealed one: three non-empty
  base64url parts joined by dots, between `TIP_SEALED_MIN` and `TIP_SEALED_MAX` characters long.

## Depends on

- [[src/Constants/Limits]]
- Standard library and packages: Std.Text.

## Invariants

- The module checks only the shape. It cannot tell what a text says.
- A text that is not sealed is refused by `Services.Tips`, so a readable report never reaches the database.
- A filled `trap` is accepted without a trace (see [[src/Services/Tips]]).
- The sealing is described in [[decisions/ADR-0015-reports-closed-in-the-browser]].

## Referenced by

[[src/Api/Registry]] · [[src/Services/Tips]] · [[src/View/Pages/Tip]] · [[src/Web/Handlers]] · [[src/_MOC]]
