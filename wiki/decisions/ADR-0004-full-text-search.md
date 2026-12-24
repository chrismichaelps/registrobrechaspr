---
type: adr
status: ACCEPTED
date: 2026-12-22
tags: [adr]
---

# ADR-0004 — Full-text search

## Context

Users search in Spanish, with and without accents, by organization name, data type, or description.
Names are often misspelled.

## Decision

1. First, a weighted Spanish full-text index. A name weighs more than a description.
2. Only when nothing matches, trigram similarity, and only over organization names.

## Alternatives rejected

- External search service: rejected. Registry data does not leave the database.
- Trigram similarity over every field: rejected. Slow, with too many false matches.

## Consequences

Full-text search does not correct misspellings. The fallback does, but only for names.
See [[domain/organization]].

## Referenced by

[[decisions/_MOC]] · [[domain/organization]]
