---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, web]
---

# Web.Respond

Source: `src/Web/Respond.pudu`

Responses with their headers and cache policy, and the page for a problem.

## Interface

- `fn page`, `uncached`, `fragment`, `document`, `answer`, `moved`.
- `fn problem(app: &Assembly.App, path: Str, found: &Problem.Problem) -> Http.Response`.
- `fn reasonLine(reason: Str) -> Str`, `fn takeReason(response) -> (Str, Http.Response)`.

## Depends on

- [[src/App/Assembly]] · [[src/Constants/Http]] · [[src/Domain/Problem]] · [[src/View/Pages/Texts]]
- Standard library and packages: Std.Html, Std.Http, Std.Http.Server.Reply.

## Invariants

- The reason of an unreachable dependency goes to the log, never to the page.
- An unavailable answer carries `retry-after: 30`.
- Every response carries the security headers.

## Referenced by

[[src/Web/Access]] · [[src/Web/Handlers]] · [[src/Web/Router]] · [[src/_MOC]]
