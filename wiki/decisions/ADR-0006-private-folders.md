---
type: adr
status: ACCEPTED
date: 2026-12-22
tags: [adr]
---

# ADR-0006 — Private folders

## Context

The project holds a database definition and a set of registry data. Neither may be published. The
definition reveals structure. The data includes evidence from third parties.

## Decision

- `supabase/` holds the database definition. It is private and listed in `.gitignore`.
- `data/` holds registry data, evidence, exports, and backups. It is private and listed in `.gitignore`.
- This wiki says that both exist and are private. It does not copy their SQL or records.

## Rationale

- A published schema helps an attacker target the database.
- Third-party evidence does not carry a licence to redistribute.

## Consequences

Schema changes are reviewed outside the public repository. A new backup goes into `data/`, never
into a public folder.

## Referenced by

[[decisions/_MOC]] · [[architecture/SECURITY]]
