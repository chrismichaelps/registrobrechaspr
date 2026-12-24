---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, view]
---

# View.Family

Source: `src/View/Family.pudu`

The steps of a guide made to fit whom they are for: oneself, a minor, or an older adult.

## Interface

- `type Person = { slug, name, title: Str }`.
- `const PEOPLE: Array[Person]` - whom a plan may be for, oneself first: `yo`, `menor`, `mayor`.
- `fn find(slug: Str) -> Person` - the person named, or oneself.
- `fn steps(guide: &Guidance.Guide, person: &Person) -> Array[Guidance.Step]` - the guide's steps. For a minor, the Social Security guide has its own steps.
- `fn own(person: &Person) -> Array[Guidance.Step]` - the steps an older adult needs whatever was exposed. Empty for the others.

## Depends on

- [[src/View/Guidance]]
- Standard library and packages: Std.Option.

## Invariants

- A minor's plan replaces only the steps of the Social Security guide. The other guides are unchanged.
- The minor's steps cover freezing credit with each of the three agencies, a manual search for a credit report, and what to do about the warning signs.
- An older adult's steps come before the guide's steps. They cover handling the checks with that person present, agreeing what to do about an urgent call, and comparing visits with Medicare statements.
- The steps link to official pages and carry the number of Medicare's fraud line where it applies.

## Referenced by

[[src/View/Pages/Plan]] · [[src/_MOC]]
