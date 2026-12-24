---
type: adr
status: ACCEPTED
date: 2026-12-22
tags: [adr]
---

# ADR-0007 — Shared callback types

## Context

Handlers, views, and readers take functions as arguments. Each signature wrote the arrow type out in
full, so the same shape (for example "a pure function from a value to a value") appeared under many
names and many spellings. A change to one of them was easy to miss.

## Decision

Function types live in one module, `Utils.Callback`. Each type is named by its role, not by its
shape: `CallbackOf`, `Thunk`, `Transform`, `Mapper`, `BiMapper`, `TryMapper`. The module keeps only the
aliases in use. A signature, field, or table uses the name. No signature restates the arrow form.
The roles of the web answers are named in `Web.Contracts`.

## Rationale

- A reader sees the role of a parameter from its name.
- A shape is defined once and reused in every unit.
- The fallible variants carry the same `Result` shape as the rest of the code.

## Consequences

- A new function shape needs a named type in `Utils.Callback` before it is used.
- Readers look up a role in one place; see [[src/Utils/Callback]] and [[src/Web/Contracts]].
- The types are names for function shapes; they add no new behaviour.

## Grill Log

- Q: Why roles and not shapes? A: A role says what the function is for; two functions of the same
  shape can play different roles.
- Q: Why keep the side-effect callbacks in the same module? A: One list of function types is easier
  to check than several.

## Referenced by

[[decisions/_MOC]] · [[src/Utils/Callback]] · [[src/Web/Contracts]] · [[architecture/_MOC]]
