---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, domain]
---

# Domain.Deadline

Source: `src/Domain/Deadline.pudu`

The duties to tell someone about a breach: where the people live whom it protects, which kind of organization owes them, to whom, how long they are given, and the day that falls on. Calculated, not stored.

## Interface

- `type Term = Promptly | Hours(Int) | Days(Int) | Workdays(Int)`.
- `type Rule = { home, bodies, who, whom, term, limit, since, rule, text }` - one duty in force. `home` is the place it protects (`puerto-rico`, `florida`, or empty for every place). `bodies` are the kinds of organization it reaches. `text` is the address of the rule's text, or empty when none is on file.
- `type Body = { slug, name }`; `const BODIES: Array[Body]` - the kinds of organization a visitor may choose. The first, `empresa`, is the general one.
- `const HOMES: Array[Body]` - the places a visitor may choose: Puerto Rico and Florida.
- `type Asked = { body, home, day: Str }` - the kind chosen, the place of the person, and the day the breach was found, as written.
- `type Due = { rule, day: Option[Dates.Day] }` - a duty and the day it falls on, or none when the rule gives no number.
- `const RULES: Array[Rule]` - the rules in force, with the law or regulation each cites.
- `const PUERTO_RICO`, `FLORIDA` - the place slugs. `PUERTO_RICO_LAW`, `FLORIDA_LAW` - where the two state laws are read.
- `fn today(now: Int) -> Dates.Day` - today in Puerto Rico, from a clock in milliseconds.
- `fn bodyOf(slug: Str) -> Str` - the slug given, or the general kind when it is unknown.
- `fn homeOf(slug: Str) -> Str` - Florida when the slug says so, otherwise Puerto Rico.
- `fn ends(term: &Term, from: &Dates.Day) -> Option[Dates.Day]` - the last day of a term that starts on a day.
- `fn dues(body: Str, home: Str, from: &Dates.Day) -> Array[Due]` - what one kind of organization owes people of a place after finding a breach on a day.

## Depends on

- [[src/Utils/Dates]]
- Standard library and packages: none beyond the language's own types.

## Invariants

- Terms are promptly, hours, days, or workdays. Hours count up to the last day they may reach (a part day counts as a whole day).
- Workdays skip Saturdays and Sundays. Holidays are not skipped.
- Promptly has no day: the rule gives no number.
- Today is Puerto Rico's day (UTC minus four hours all year), not the server's.
- A rule applies when its kind of organization is listed and its place is the person's place or every place. Federal rules hold everywhere. The Puerto Rico rules apply to people living there. The three Florida rules (section 501.171) apply to people living in Florida.
- The rules reach only the kinds of organization listed for them. A provider of the Government has a rule of its own.

## Referenced by

[[src/View/Pages/Abroad]] · [[src/View/Pages/Deadlines]] · [[src/Web/Handlers]] · [[src/_MOC]]
