---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, web]
---

# Web.Heads

Source: `src/Web/Heads.pudu`

Answers the headers-only requests that link previews and monitors send.

## Interface

- `fn middleware() -> Route.Middleware` - turns a HEAD request into the GET of the same address.

## Depends on

- Standard library and packages: Std.Http, Std.Http.Server.Route.

## Invariants

- The server answers a HEAD with the headers of the GET and leaves the body out.
- It runs before the memory and compression layers, so those see a GET.

## Referenced by

[[src/Main]] · [[src/_MOC]]
