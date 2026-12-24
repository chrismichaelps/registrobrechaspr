---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, constants]
---

# Constants.Codes

Source: `src/Constants/Codes.pudu`

Stable failure codes and the sentence a person reads for each one.

## Interface

- `const UNAVAILABLE`, `INVALID_INPUT`, `RATE_LIMITED`, `NOT_FOUND: Str` - the four codes.
- `const QUESTION_LONG`, `QUESTION_LINKED`, `BROKEN_ADDRESS: Str` - a question that is too long, one with a link, and a question form whose hidden fields are not well formed ([[src/Validation/Question]]).
- `const MESSAGES: Map[Str, Str]` - the sentence for each code.
- `const GENERIC: Str` - the sentence for a failure without its own.

## Depends on

- Nothing inside `src/`.

## Invariants

- A code missing from `MESSAGES` is shown with `GENERIC`.

## Referenced by

[[src/Domain/Problem]] · [[src/Validation/Question]] · [[src/_MOC]]
