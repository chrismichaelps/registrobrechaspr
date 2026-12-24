---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, api]
---

# Api.Registry

Source: `src/Api/Registry.pudu`

The arguments of every database function the site calls, and the one-shot runs that send them.

## Interface

- `type Reading = { function, arguments }`.
- `fn plain`, `bySlug`, `cases`, `organizations`, `reports`, `everywhere`, `suggest`, `exported` - build a reading. `reports` reads one state's federal reports (`usa_state`); `everywhere` searches every state's reports by organization name (`usa_search`).
- `fn run(gateway, reading) -> Problem.Answer[Json.Json]` - runs a reading through the gateway.
- `fn submitTip(gateway, sealed: Str, visitor: Str) -> Problem.Answer[()]` - records a sealed report under the visitor's daily digest.

## Depends on

- [[src/Api/Supabase/Gateway]] · [[src/Constants/Limits]] · [[src/Constants/Supabase]] · [[src/Domain/Filters]] · [[src/Domain/Problem]]
- Standard library and packages: Std.Json.

## Invariants

- Readings are repeated once after a transient failure; a tip is never repeated.

## Referenced by

[[src/App/Handlers/Registry]] · [[src/Services/Registry]] · [[src/Services/Tips]] · [[src/_MOC]]
