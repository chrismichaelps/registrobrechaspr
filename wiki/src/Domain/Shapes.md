---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, domain]
---

# Domain.Shapes

Source: `src/Domain/Shapes.pudu`

The record templates that several pages share.

## Interface

- `template Listed[T] { { items: Array[T], total: Int, next: Option[Str] } }` - one page of a listing.
- `template Severities[N] { { critical: N, high: N, medium: N, low: N } }` - a count per severity.

## Depends on

- Nothing inside `src/`.

## Invariants

- Records reuse these shapes with `extends` (ADR-0008).

## Referenced by

[[src/Domain/Case]] · [[src/Domain/Registry]] · [[src/_MOC]]
