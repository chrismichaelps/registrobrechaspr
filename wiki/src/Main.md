---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, main]
---

# Main

Source: `src/Main.pudu`

The process start: loads the settings, builds the application, listens, and stops cleanly.

## Interface

- `fn main() -> Int` - returns 0 on a clean stop, 1 on a start-up or run failure.

## Depends on

- [[src/App/Assembly]] · [[src/App/Logging]] · [[src/Config/Settings]] · [[src/Constants/Limits]] · [[src/Services/Runtime]] · [[src/Web/Access]] · [[src/Web/Heads]] · [[src/Web/Remember]] · [[src/Web/Router]] · [[src/Web/Static]]
- Standard library and packages: Std.Compress.Gzip, Std.Http.Server, Std.Io, Std.Result, PuduLangLog.Logger, PuduLangLog.Value.

## Invariants

- A start-up failure is written to standard error with its reason.
- The request logger is closed when the server stops.
- The middleware runs from the outside in: request log, headers-only requests ([[src/Web/Heads]]), memory, compression, static files, then the router. Memory therefore keeps the compressed answer.
- The server runs until it is stopped: the connection limit is 0 (no limit), because the server library counts every connection ever accepted, not those open at once.

## Referenced by

No module inside `src/`. [[src/_MOC]]
