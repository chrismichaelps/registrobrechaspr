---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, web]
---

# Web.Static

Source: `src/Web/Static.pudu`

Serves files from the public folder and nothing else.

## Interface

- `fn isServed(path: Str) -> Bool`.
- `fn middleware(root: Str) -> Route.Middleware`.

## Depends on

- [[src/Constants/Http]] · [[src/Constants/Routes]]
- Standard library and packages: Std.Http, Std.Http.Server.Reply, Std.Http.Server.Route, Std.Io, Std.Option, Std.Text.

## Invariants

- Only assets paths, the favicon, and the service worker at the root (`/trabajador.js`) are served; `..` and characters outside the allowed set are refused.
- Only the listed extensions are served; a versioned file or a font is cached for a year.

## Referenced by

[[src/Main]] · [[src/Web/Worker]] · [[src/_MOC]]
