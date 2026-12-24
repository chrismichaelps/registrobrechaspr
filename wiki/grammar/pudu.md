---
type: grammar
language: Pudu
version: "0.1.5"
tags: [grammar]
aliases: [Grammar — Pudu]
date: 2026-12-22
---

# Grammar — Pudu

Pinned to the 0.1.5 release, with its standard library and packages. Where this page and the
compiler disagree, the compiler wins, and this page is corrected in the same change.

## SDK discovery map

| Need | Module | Entry points |
| --- | --- | --- |
| Pages | `Std.Html`, `Std.Html.Build` | `Html`, `text`, `trusted`; `H.div().class(..).says(..).holding([..])` |
| Routing | `Std.Http.Server.Route` | `Request`, `get`, `post`, `routing`, `withFallback`, `dispatch`, `param`, `queryParam`, `header` |
| Replies | `Std.Http.Server.Reply` | `page`, `html`, `json`, `text`, `empty`, `tooManyRequests` |
| Server | `Std.Http.Server` | `start`, `server`, `withLimits`, `using`, `run`, `stop` |
| HTTP | `Std.Http` | `Request`, `Response`, `Status`, `status`, `header`, `methodFrom` |
| JSON | `Std.Json` | `Json`, `decode`, `encode`, `field`, `asText`; `derives Json.Encode, Json.Decode` |
| Bytes | `Std.Bytes` | `encodeBase64Url`, `decodeBase64Url`, `toText` |
| Time | `Std.Time` | `currentInstant`, `fromRfc3339`, `toRfc3339`, `toDate`, `atUtc` |
| URLs | `Std.Url` | `encodeComponent`, `decodeComponent`, `parseQuery`, `renderQuery` |
| Shared state | `Std.Sync` | `cell`, `get`, `set`, `mutex`, `withLock` |
| Tests | `Std.Test` | `suite`, `equals`, `that`, `run` |

| Package | Used for |
| --- | --- |
| `pudu-lang-environment` | `.env` and process variables bound into `Config/` |
| `pudu-lang-validator` | every form and command checked before use |
| `pudu-lang-httpclient` | the database API client in `Api/` |
| `pudu-lang-resilience` | timeouts, retries, circuit breaker |
| `pudu-lang-mediator` | every page and action is a message |
| `pudu-lang-log` | structured request and failure events |

## Modules and imports

- One module per file. The module name is its path under `src/`.
- Imports are absolute and aliased.
- The standard library resolves from the release. Packages resolve from `deps/` after a locked install.

## Architectural laws

- **Layer law:** a module imports only from its own layer or below ([[architecture/_MOC]]).
  `Constants` and `Utils` import nothing from the application.
- **Magic values** (paths, limits, codes, cache policies) live in `Constants/`.
- **Failures are values:** every service answers `Result[T, Problem]`.
- **No secret in a page, a log, or an error.** Secret settings use `Secret.Secret`.
- **Text from a request or the database is rendered with `says`, never `raw`.**

## Syntax and naming

- Types, traits, modules, and variants are `PascalCase`. Values are `camelCase`. Constants are `UPPER_SNAKE_CASE`.
- Every file header and exported type carries a namespace and intent comment.
- Every `fn` and `const` carries a short `///` comment stating what it answers or holds.

## Known traps

- A brace inside a string literal is interpolation. A literal brace is `\{` or `\}`.
- `Result` and `Option` have no methods. Use `Result.map` and `Option.unwrapOr`.
- A tuple is indexed with `[n]`, not `.n`.
- `items[i]` and `items.get(i)` stop the program when `i` is out of range. Test the length first.
- `&-1` lexes as wrapping subtraction. Write `&(-1)`.
- A `Map` built inside a function is rebuilt on every call. Keep lookup tables as module `const`.
- A list literal holds about 512 entries at most. Split large catalogs by area.

## Referenced by

[[grammar/_MOC]] · [[architecture/_MOC]]
