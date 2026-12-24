---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, utils]
---

# Utils.Dates

Source: `src/Utils/Dates.pudu`

Calendar days written in Spanish, for pages and news feeds.

## Interface

- `const MONTHS: Array[Str]` - month names, January first.
- `type Day` - year, month, day.
- `fn parse(text: Str) -> Option[Day]` - reads the first ten characters as `YYYY-MM-DD`.
- `fn long`, `short`, `monthYear`, `knownShort` - Spanish date text; `known(text, precision)` - a date no more exact than its precision.
- `fn feed(text: Str) -> Str` - the date in feed format, at noon UTC.
- `fn weekday(at: &Day) -> Int` - Sunday as 0.
- `fn ofCount(days: Int) -> Day` - the day that many days after 1970-01-01; `fn count(at: &Day) -> Int` is the reverse.
- `fn written(at: &Day) -> Str` - `YYYY-MM-DD`, with zero-padded month and day.
- `fn real(text: Str) -> Option[Day]` - a `YYYY-MM-DD` text, only when it names a real calendar day and writes back unchanged (no 31 February).

## Depends on

- Nothing inside `src/`.
- Standard library and packages: Std.Option, Std.Text.

## Invariants

- Text that is not a date is shown as it came.
- `real` accepts a text only when its day, written again, gives the same text.

## Referenced by

[[src/Domain/Deadline]] · [[src/Feeds/Factory]] · [[src/View/Components/Cases]] · [[src/View/Pages/Deadlines]] · [[src/View/Letter]] · [[src/View/Pages/CaseDetail]] · [[src/View/Pages/Home]] · [[src/View/Pages/Reports]] · [[src/_MOC]]
