---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, validation]
---

# Validation.Check

Source: `src/Validation/Check.pudu`

The shared runner of the validation layer: it builds a validator from rules, runs it, and turns the verdict into the first thing to put right.

## Interface

- `fn all[T](rules: &Array[Rule.Rule[T]]) -> Validator.Validator[T]` - a validator holding the rules in order; it stops at the first rule broken.
- `fn run[T](validator: &Validator.Validator[T], value: T) -> Result[T, Str]` - the value when every rule holds, or the code of the first rule broken. The value is never part of the answer.
- `fn accepted[T](validator: &Validator.Validator[T], value: T) -> Problem.Answer[T]` - the same, answered as a problem: a broken rule becomes `Invalid`.

## Depends on

- [[src/Constants/Codes]] · [[src/Domain/Problem]]
- Pudu validation library (rules, rule text checks, validator).

## Invariants

- The first rule broken decides the answer. A rule with no code gives `INVALID_INPUT`.
- The value that was checked is not returned in an error, so a refused text is not repeated by the runner.

## Referenced by

[[src/Validation/Question]] · [[src/Validation/Tip]] · [[src/_MOC]]
