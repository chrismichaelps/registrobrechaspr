---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, utils]
---

# Utils.Query

Source: `src/Utils/Query.pudu`

Builds query strings for links.

## Interface

- `fn render(pairs: &Array[(Str, Str)]) -> Str` - `?a=1&b=2` from the pairs with a non-empty value; empty text when none remain.

## Depends on

- Nothing inside `src/`.
- Standard library and packages: Std.Url.

## Invariants

- Names and values are percent-encoded.

## Referenced by

[[src/Domain/Filters]] · [[src/_MOC]]
