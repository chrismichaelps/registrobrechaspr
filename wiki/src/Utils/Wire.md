---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, utils]
---

# Utils.Wire

Source: `src/Utils/Wire.pudu`

Reads JSON into a type the caller chooses.

## Interface

- `fn decode[T: Json.Decode](json: &Json.Json) -> Result[T, Json.DecodeError]`.
- `fn parse[T: Json.Decode](text: Str) -> Result[T, Str]` - from JSON text, with the failure explained as text.

## Depends on

- Nothing inside `src/`.
- Standard library and packages: Std.Json.

## Invariants

- The target type is decided by the caller, not by this module.

## Referenced by

[[src/Services/Registry]] · [[src/_MOC]]
