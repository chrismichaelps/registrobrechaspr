---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, app]
---

# App.Pipeline

Source: `src/App/Pipeline.pudu`

What every message passes through: the recorder, and an alarm that writes faults and unavailable dependencies to the log.

## Interface

- `const FAULT`, `const UPSTREAM` - the log messages.
- `fn isFault[E](failure: &Messaging.Failure[E]) -> Bool`.
- `fn registrations(messages: &Logger.Logger) -> Array[Registration.Registration]`.
- `fn problemOf(failure: &Messaging.Failure[Problem.Problem]) -> Problem.Problem`.

## Depends on

- [[src/Domain/Problem]]
- Standard library and packages: PuduLangLog.Logger, PuduLangLog.Value, PuduLangMediator.Behaviors.Logging, PuduLangMediator.Context, PuduLangMediator.Message, PuduLangMediator, PuduLangMediator.Open, PuduLangMediator.Registration.

## Invariants

- A crash or a missing route is written as an error; an unavailable dependency as a warning.
- A cancelled request is an unavailable problem.

## Referenced by

[[src/App/Assembly]] · [[src/Web/Handlers]] · [[src/_MOC]]
