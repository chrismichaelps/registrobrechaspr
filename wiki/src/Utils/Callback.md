---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, utils]
---

# Utils.Callback

Source: `src/Utils/Callback.pudu`

The shared function types. Each type is named by its role here, so no signature restates an arrow type (ADR-0007). The file keeps only the aliases that are in use.

## Interface

- Side effect only: `CallbackOf[A]`.
- Pure values: `Thunk[T]`, `Transform[T]`, `Mapper[I, O]`, `BiMapper[A, B, O]`.
- Tests: `Predicate[T]` - a pure test that a value passes or not (used by [[src/Domain/Tally]]).
- Fallible: `TryMapper[I, O, E]`.

The roles of the web answers are named in [[src/Web/Contracts]], which builds on these aliases.

## Depends on

- Nothing inside `src/`.

## Invariants

- Function types never appear inline in a signature, field, or table (file header comment).
- A new function shape gets a named alias here before it is used. An alias with no use is removed.

## Referenced by

[[src/App/Handlers/Registry]] · [[src/Domain/Filters]] · [[src/View/Components/Filters]] · [[src/Web/Contracts]] · [[src/Web/Remember]] · [[src/Web/Handlers]] · [[src/_MOC]]
