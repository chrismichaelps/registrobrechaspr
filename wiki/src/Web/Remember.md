---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, web]
---

# Web.Remember

Source: `src/Web/Remember.pudu`

Keeps finished pages and text files (CSS and JavaScript) in memory for a minute, since they are the same for every visitor. Answers that
hold something about one visitor are never kept.

## Interface

- `fn isShared(response: &Http.Response) -> Bool` - true for a 200 answer whose cache policy is the page, reference, asset, or immutable policy.
- `fn middleware(clock: Callback.Thunk[Int]) -> Route.Middleware` - answers repeated reads of an address from memory. A compressed and a plain answer to the same address are kept apart.
- `fn elapsed() -> Int` - the clock of the running site, in milliseconds.

## Depends on

- [[src/Constants/Http]] · [[src/Constants/Limits]] · [[src/Utils/Callback]]
- Standard library and packages: Std.Http, Std.Http.Server.Route, Std.Option, Std.Result, Std.Sync, Std.Time.

## Invariants

- Only GET requests are answered from memory; every other method goes to the next handler.
- An answer is kept by its address for 60 seconds (`Limits.FRESH_MILLIS`).
- At most 400 answers are kept (`Limits.REMEMBERED_MAX`); a full memory starts again empty.
- Only shared answers are kept: a 200 with the page, reference, asset, or immutable cache policy. Private answers are never kept.
- A compressed answer is kept under a key of its own, so each reader gets the form it asked for.

## Referenced by

[[src/Main]] · [[src/_MOC]]
