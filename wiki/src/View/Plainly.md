---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, view]
---

# View.Plainly

Source: `src/View/Plainly.pudu`

The plain summary of an answer about the whole registry. Each summary says in the fewest and plainest words what an intention comes down to.

## Interface

- `const PLAINLY: Map[Str, Str]` - the summary for each intention in the map, keyed by the intention's name in the model.
- `fn of(intention: Str) -> Str` - the summary for an intention. An intention with no summary gets a general sentence about what the registry holds.

## Depends on

- Standard library and packages: Std.Text.

## Invariants

- Every summary is fixed text. It names no record and no count.
- The summaries are written in the formal register ([[decisions/ADR-0013-formal-neutral-spanish]]).
- The map covers 20 of the 33 intentions. The rest use the general sentence, so an answer is never empty.

## Referenced by

[[src/View/Answers]] · [[src/Domain/Question]] · [[src/_MOC]]
