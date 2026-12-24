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
- `fn legible(value: Str) -> Str` - the text as a person sees it: hidden characters (controls, marks over a letter, marks of direction and of no width, tag letters) removed; wide spaces made spaces; full-width letters and digits of other scripts made plain.
- `fn listed(items: &Array[Str]) -> Str` - joins items in Spanish: commas, then «y», or «e» before a word that starts with «i» or «hi». One item is returned as it is; none gives an empty text.

## Depends on

- Nothing inside `src/`.
- Standard library and packages: Std.Char, Std.Option, Std.Text.

## Invariants

- Initials are taken from the first two words of the name.
- `legible` is the first step of any check of a question's text, so a look-alike of a digit cannot hide a telephone number.

## Referenced by

[[src/View/Components/Parts]] · [[src/Validation/Question]] · [[src/Web/Handlers]] · [[src/_MOC]]
