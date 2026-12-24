---
type: adr
status: SUPERSEDED
date: 2026-12-22
tags: [adr]
---

# ADR-0009 — Visual identity

Superseded by [[decisions/ADR-0010-public-sans-identity]]. The text below stays as it was decided.

## Context

The registry covers Puerto Rico, a territory of the United States. The page must look like part of
that place without claiming to be an official body. Colour and icons must not be the only way a
reader learns a risk level.

## Decision

- The palette is the blue `#0a3161` and the red `#b31942` of the United States flag, with white.
  The theme colour is `#0a3161` ([[src/Constants/App]]).
- Blue leads: the top bar, the home hero, and the footer. Red is an accent only.
- The search sits in the home hero, so a reader can start at once.
- A row in a listing puts the organization first, then the title and the figures.
- Risk is always shown as bars and a word, never colour alone ([[src/View/Components/Parts]]).
- There is no official seal, and the site makes no claim of being an agency.

## Rationale

- A reader from the territory sees the flag's own colours.
- The bars and the word keep the level clear to a reader who cannot see colour.
- The site stays a registry of public sources, not an authority.

## Consequences

- A change of palette changes the brand mark too; the mark is drawn by `scripts/brand.py` in the same
  two colours, with a lighter red for dark backgrounds.
- No seal or emblem of any body is added to the pages.

## Grill Log

- Q: Why not a seal? A: A seal suggests an official body. The site is not one.
- Q: Why bars and a word for risk? A: Colour alone fails for a reader who cannot tell the colours
  apart.

## Referenced by

[[decisions/_MOC]] · [[decisions/ADR-0010-public-sans-identity]] · [[src/View/Layout]] · [[architecture/_MOC]]
