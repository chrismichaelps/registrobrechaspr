---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, domain]
---

# Domain.Registry

Source: `src/Domain/Registry.pudu`

The shapes of every page other than a single case: organizations, the home page, statistics, providers, sanctions, threats, sources, and the sitemap index.

## Interface

- Organizations: `OrganizationCard`, `Directory`, `Profile`, `Provider`.
- Figures: `Totals`, `Year`, `Series`, `Home`, `Statistics`.
- `Report` pairs the statistics with every exported case they were counted from, for the statistics page.
- Sanctions: `Sanction`, `Sanctions`.
- Threats: `Period`, `Month`, `Advisory`, `Threats`.
- Sources: `Citation` (a case that rests on a source: slug, record, and title), `Reference` (a source with the cases that rest on it, and whether the sanctions or threats pages rest on it too), `Note`, `Library`.
- Index: `Entry`, `CaseEntry`, `Index`.

## Depends on

- [[src/Domain/Case]] · [[src/Domain/Shapes]]
- Standard library and packages: Std.Json.

## Invariants

- `Directory` and `Period` and `Month` reuse the templates of `Domain.Shapes` through `extends`.
- `Reference` extends the source shape of `Domain.Case`, so a case and the sources page read the same fields.
- A period's severity counts are optional where a report leaves one out.

## Referenced by

[[src/App/Messages]] · [[src/Feeds/Crawl]] · [[src/Domain/Tally]] · [[src/View/Components/Figures]] · [[src/View/Components/Organizations]] · [[src/View/Pages/Home]] · [[src/View/Pages/Organizations]] · [[src/View/Pages/Reports]] · [[src/View/Pages/Texts]] · [[src/Web/Handlers]] · [[src/_MOC]]
