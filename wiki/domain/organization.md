---
type: domain
tags: [domain]
date: 2026-12-22
---

# Organization

An organization is a Puerto Rico entity that appears in one or more cases. It may be the affected
party or the reporting party.

## Fields

- **Name:** the public name used in the registry.
- **Sector:** the organization's category. The sector is copied into each case so that filtered
  lists need no join.
- **Cases:** the cases that name it, with their certainty and risk.

## Search

- The main search uses Spanish full-text search over names and case text.
- Only when the main search finds nothing does the server compare names by trigram similarity.
  That fallback applies to organization names only ([[decisions/ADR-0004-full-text-search]]).

## Following

A visitor can follow organizations. The list is kept in the browser, not on the server
([[architecture/SECURITY]]).

## Rules

- An organization is not deleted. It is corrected or annotated.
- Two names that refer to one entity are merged, with a note that records the merge.

## Referenced by

[[domain/_MOC]] · [[domain/case]]
