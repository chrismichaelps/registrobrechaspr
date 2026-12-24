---
type: adr
status: ACCEPTED
date: 2026-12-22
tags: [adr]
---

# ADR-0003 — Breaches and incidents in two records

## Context

A breach is an exposure of personal data. An incident is an attack without proven exposure. Adding
them into one figure would overstate the number of breaches.

## Decision

Each case is either a breach or an incident, never both. Breach and incident figures are shown
separately and are never added together.

## Rationale

- An incident may have no known affected people. Adding it would inflate the breach count.
- Certainty for a breach and for an incident is judged on different criteria ([[domain/case]]).

## Consequences

A case that changes from incident to breach changes type only with a new source. The change is
recorded in the [[CHANGELOG]].

## Referenced by

[[decisions/_MOC]] · [[domain/case]]
