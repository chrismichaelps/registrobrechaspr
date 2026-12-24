---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, web]
---

# Web.Contracts

Source: `src/Web/Contracts.pudu`

The roles of the functions that answer the web, named once for every route.

## Interface

- `type Answering = BiMapper[&App, &Request, Response]` - answers a request with the application at hand.
- `type Showing[R] = Mapper[R, Response]` - turns a value that was read into an answer.
- `type PageOf[R] = BiMapper[Str, &R, Html]` - a page drawn from the site's address and a value.
- `type StillPage = Mapper[Str, Html]` - a page that depends only on the site's address.

## Depends on

- [[src/App/Assembly]] · [[src/Utils/Callback]]
- Standard library and packages: Std.Html, Std.Http, Std.Http.Server.Route.

## Invariants

- A route names its function by one of these roles; no route restates the arrow form.

## Referenced by

[[src/Web/Handlers]] · [[src/_MOC]] · [[decisions/ADR-0007-shared-callback-types]]
