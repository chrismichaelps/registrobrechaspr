---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, web]
---

# Web.Access

Source: `src/Web/Access.pudu`

One structured event per request, written after the response is made.

## Interface

- `const COMPLETED`, `const FAILED` - the event messages.
- `fn middleware(logger: &Logger.Logger) -> Route.Middleware`.

## Depends on

- [[src/Web/Respond]]
- Standard library and packages: Std.Http, Std.Http.Server.Route, Std.Time, PuduLangLog.Logger, PuduLangLog.Value.

## Invariants

- The query string and the address are never written to the log.
- A response of 500 or more is written as an error with its reason.

## Referenced by

[[src/Main]] · [[src/_MOC]]
