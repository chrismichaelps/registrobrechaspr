---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, assistant]
---

# Assistant.Words

Source: `src/Assistant/Words.pudu`

A question as the numbers the model reads. Training and the site share this file, so both see the same thing.

## Interface

- `const BUCKETS: Int` - 2048 places a feature can fall in.
- `const ORGANIZATION: Str` (`"xorg"`) and `const YEAR: Str` (`"xano"`) - the masks that stand in for a name and a year.
- `fn split(text: Str) -> Array[Str]` - lower case, without accents or punctuation.
- `fn years(words: &Array[Str]) -> Array[Str]` - the words that are years from 2000 to 2100.
- `type Span` - `from` and `to`, the words from one place up to another.
- `fn masked(words: &Array[Str], name: Span) -> Array[Str]` - the words with a name replaced by the organization mask.
- `fn features(words: &Array[Str]) -> Array[Int]` - the lit places: each word, the word before it, and three-letter pieces of longer words.
- `fn share(count: Int) -> Float` - the weight of each lit place, so a long question weighs as much as a short one.

## Depends on

- Standard library only: Std.Math.Float, Std.Option, Std.Text.

## Invariants

- The same text always lights the same places.
- The organization and year masks never produce three-letter pieces.

## Referenced by

[[src/Assistant/Model]] · [[src/Assistant/Subject]] · [[src/Services/Assistant]] · [[architecture/TRAINING]] · [[src/_MOC]]
