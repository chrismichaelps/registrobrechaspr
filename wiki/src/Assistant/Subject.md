---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, assistant]
---

# Assistant.Subject

Source: `src/Assistant/Subject.pudu`

Finds the organization a question is about, and the place of a name nobody knows.

## Interface

- `type Named = { slug, name: Str }` - an organization by its slug and name.
- `type Found = { organizations: Array[Named], span: Words.Span }` - the organizations a question may mean, and the words that name them.
- `type Ordinary = Map[Str, Bool]` - common words that are never taken for a name.
- `fn find(words, ordinary, organizations) -> Found` - the organizations named in the words.
- `fn around(words, place, parts) -> Words.Span` - the words that surround a place.
- `fn strangers(words, ordinary) -> Array[Int]` - places that may be a name the registry does not hold.
- `fn isSlip(word, ordinary) -> Bool` - whether a word is a common word that only looks like a name.

## Depends on

- [[src/Assistant/Words]]
- Standard library and packages: Std.Diff.

## Invariants

- A name that fits several organizations returns all of them, for the page to offer as choices.

## Referenced by

[[src/Services/Assistant]] · [[src/_MOC]]
