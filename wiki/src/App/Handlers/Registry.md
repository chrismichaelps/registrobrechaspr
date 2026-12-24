---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, app]
---

# App.Handlers.Registry

Source: `src/App/Handlers/Registry.pudu`

Binds each kind of request to the function that answers it.

## Interface

- `fn registrations(kinds: &Messages.Kinds, runtime: &Runtime.Runtime) -> Array[Registration.Registration]`.

## Depends on

- [[src/Api/Registry]] · [[src/App/Messages]] · [[src/Constants/Supabase]] · [[src/Domain/Filters]] · [[src/Domain/Problem]] · [[src/Services/Registry]] · [[src/Services/Runtime]] · [[src/Services/Tips]] · [[src/Utils/Callback]]
- Standard library and packages: PuduLangMediator.Context, PuduLangMediator, PuduLangMediator.Registration.

## Invariants

- Each reading is written where its type is known: a closure made inside a generic function loses that function's decoder (ADR-0008).
- Tips are submitted through `Services.Tips`.

## Referenced by

[[src/App/Assembly]] · [[src/_MOC]]
