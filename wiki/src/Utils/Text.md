---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, utils]
---

# Utils.Text

Source: `src/Utils/Text.pudu`

Text tidying: collapsing whitespace, truncating with an ellipsis, and initials for avatars.

## Interface

- `fn collapse(value: Str) -> Str` - removes line breaks and tabs and collapses runs of space.
- `fn truncate(value: Str, max: Int) -> Str` - cut to `max` characters, ending in an ellipsis when cut.
- `fn initials(name: Str) -> Str` - up to two upper-case initials; `?` when there are none.
- `fn isBlank(value: Str) -> Bool`.
- `fn listed(items: &Array[Str]) -> Str` - joins items in Spanish: commas, then «y», or «e» before a word that starts with «i» or «hi». One item is returned as it is; none gives an empty text.

## Depends on

- Nothing inside `src/`.
- Standard library and packages: Std.Text.

## Invariants

- Initials are taken from the first two words of the name.

## Referenced by

[[src/View/Components/Parts]] · [[src/Web/Handlers]] · [[src/_MOC]]
