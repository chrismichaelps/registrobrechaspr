---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, services]
---

# Services.Registry

Source: `src/Services/Registry.pudu`

The registry read through a short memory, so most page views do not reach the database.

## Interface

- `fn read[T: Json.Decode](runtime, reading) -> Problem.Answer[T]` - reuses an answer younger than a minute.
- `fn readOnce[T: Json.Decode](runtime, reading) -> Problem.Answer[T]` - always reads the database.
- `fn recall(runtime, reading, now: Int) -> Problem.Answer[Json.Json]`.
- `fn everyCase(runtime) -> Problem.Answer[Array[Case.Exported]]` - all published cases, page after page.
- `fn report(runtime) -> Problem.Answer[Registry.Report]` - the statistics with every published case they were counted from.

## Depends on

- [[src/Api/Registry]] · [[src/Constants/Limits]] · [[src/Domain/Case]] · [[src/Domain/Problem]] · [[src/Domain/Registry]] · [[src/Services/Runtime]] · [[src/Utils/Wire]]
- Standard library and packages: Std.Json, Std.Option, Std.Result, Std.Sync, Std.Time.

## Invariants

- When the database cannot be reached, an answer up to a day old is shown instead of a failure.
- The memory is cleared when it reaches its bound of 400 entries.
- A document of the wrong shape is a database-side failure.
- The report reads the statistics and then every case. It fails if either read fails; the short memory of `read` applies to each read.

## Referenced by

[[src/App/Handlers/Registry]] · [[src/_MOC]]
