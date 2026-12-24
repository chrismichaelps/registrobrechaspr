---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, assistant]
---

# Assistant.Model

Source: `src/Assistant/Model.pudu`

A trained softmax regression that says what a question is after. Training writes the model; the site reads it at start.

## Interface

- `type Model = { intentions, step, bias, weights, ordinary, asked, right }` - what training leaves; decoded from and encoded to JSON.
- `type Guess = { intention: Str, likelihood: Float }` - an intention and how likely it is, from 0 to 1.
- `const SURE: Float` (`0.45`) - the likelihood below which the page offers choices instead of an answer.
- `fn read(text: Str) -> Result[Model, Str]` - decodes the model file.
- `fn guesses(model: &Model, words: &Array[Str]) -> Array[Guess]` - every intention with its likelihood, most likely first.

## Depends on

- [[src/Assistant/Words]]
- Standard library and packages: Std.Json, Std.Math.Float.

## Invariants

- Likelihoods add up to one.
- Weights are whole numbers; the file is about 189 KB.
- `asked` and `right` record the last exam; they do not change an answer.

## Referenced by

[[src/Services/Assistant]] · [[src/Services/Runtime]] · [[architecture/TRAINING]] · [[decisions/ADR-0012-records-not-generated-text]] · [[src/_MOC]]
