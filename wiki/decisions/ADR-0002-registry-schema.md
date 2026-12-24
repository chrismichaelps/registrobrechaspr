---
type: adr
status: ACCEPTED
date: 2026-12-22
tags: [adr]
---

# ADR-0002 — Registry schema

## Context

The registry is read far more often than it is written. Pages filter by sector, certainty, risk,
and origin, and they show counts.

## Decision

- Normalized tables for cases, organizations, sources, and evidence.
- Typed enumerations for certainty, risk, and case type.
- The sector is copied into each case, so filtered lists avoid a join.
- Counters maintained by triggers or by the import.
- Rollups stored as materialized views, refreshed at import.

## Alternatives rejected

- External search service: rejected. It adds a second store to protect and a second dependency.
- Offset pagination: rejected. It is slow on deep pages and can repeat or skip rows.
- Counting on every request: rejected. Cost grows with every visit.

## Consequences

Writing a case costs more, because counters change. Reading a page costs little.
See [[architecture/PERFORMANCE]].

## Referenced by

[[decisions/_MOC]] · [[domain/case]]
