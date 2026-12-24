---
type: adr
status: ACCEPTED
date: 2026-12-22
tags: [adr]
---

# ADR-0005 — Kind factories

## Context

The project has several concepts of "kind": data type, feed format, and certainty. Each one decides
behavior, such as what is shown, how it is exported, or what is validated. Left unordered, the rules
repeat across modules.

## Decision

Every "kind" is built by one factory module. The factory takes the kind and returns the product that
belongs to it: its label, its validation, or its output format.

## Rationale

- One list of valid kinds.
- A kind changes in one place.
- Tests walk the factory and catch a kind with no product.

## Consequences

Adding a kind means changing the factory and its tests. A kind without a product does not compile.

## Referenced by

[[decisions/_MOC]] · [[domain/case]] · [[domain/evidence]]
