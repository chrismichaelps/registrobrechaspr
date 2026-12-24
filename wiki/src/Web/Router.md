---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, web]
---

# Web.Router

Source: `src/Web/Router.pudu`

The router of the site: every route, and a page for anything else.

## Interface

- `fn routes(app: &Assembly.App) -> Route.Router`.

## Depends on

- [[src/App/Assembly]] · [[src/Domain/Problem]] · [[src/Web/Handlers]] · [[src/Web/Respond]]
- Standard library and packages: Std.Http, Std.Http.Server.Route.

## Invariants

- An unknown path answers with the missing-page problem.

## Referenced by

[[src/Main]] · [[src/_MOC]]
