---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, domain]
---

# Domain.Problem

Source: `src/Domain/Problem.pudu`

Why a use case produced no value: the problem type every service answers with, its HTTP status, its code, and its sentence.

## Interface

- `type Problem` - `Missing`, `Invalid`, `Throttled`, `Unavailable(Str)`.
- `template Answer[R] { Result[R, Problem] }`.
- `fn status(problem: &Problem) -> Int` - 404, 422, 429, or 503.
- `fn code`, `fn message`, `fn fromApi(reason: Str, httpStatus: Int) -> Problem`.
- `fn sentence(known: Str) -> Str` - the sentence of a code, or `GENERIC` when the code has none.

## Depends on

- [[src/Constants/Codes]]
- Standard library and packages: Std.Option.

## Invariants

- Failures are values: a service answers `Answer[R]` and never throws.
- A database 422 becomes `Invalid`, and a database 429 becomes `Throttled`.
- `Invalid` carries no field errors. The form fields are checked on the server by [[src/Validation/Check]] before a service runs.

## Referenced by

[[src/Api/Registry]] · [[src/Api/Supabase/Gateway]] · [[src/App/Handlers/Registry]] · [[src/App/Messages]] · [[src/App/Pipeline]] · [[src/Services/Registry]] · [[src/Services/Tips]] · [[src/Validation/Check]] · [[src/View/Pages/Texts]] · [[src/View/Pages/Tip]] · [[src/Web/Handlers]] · [[src/Web/Respond]] · [[src/Web/Router]] · [[src/_MOC]]
