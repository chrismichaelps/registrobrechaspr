---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, services]
---

# Services.Runtime

Source: `src/Services/Runtime.pudu`

The dependencies every use case is given: the gateway, the digest key, the site address, and the answers kept in memory.

## Interface

- `type Remembered = { readAt: Int, document: Json.Json }`.
- `type Runtime = { gateway, digestKey, siteUrl, reportKey, ownershipFile, model, ordinary, memory }`.
- `fn create(settings: &Settings.Settings) -> Result[Runtime, Str]`.
- `fn over(gateway, digestKey, siteUrl) -> Runtime` - for tests.

## Depends on

- [[src/Api/Supabase/Gateway]] · [[src/Config/Settings]]
- Standard library and packages: Std.Bytes, Std.Json, Std.Sync.

## Invariants

- The memory is a shared cell holding a map from reading key to answer.
- `reportKey` is the public key that closes reports; `over` leaves it empty for tests.

## Referenced by

[[src/App/Assembly]] · [[src/App/Handlers/Registry]] · [[src/Main]] · [[src/Services/Registry]] · [[src/Services/Tips]] · [[src/_MOC]]
