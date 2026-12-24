---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, view]
---

# View.Pages.Cases

Source: `src/View/Pages/Cases.pudu`

The listings of breaches and incidents with their filters and counts.

## Interface

- `fn render(siteUrl: Str, asked: &Filters.Cases, page: &Case.Page) -> Html.Html`.

## Depends on

- [[src/Constants/Routes]] · [[src/Domain/Case]] · [[src/Domain/Filters]] · [[src/Domain/Vocabulary]] · [[src/View/Components/Cases]] · [[src/View/Components/Filters]] · [[src/View/Components/Parts]] · [[src/View/Layout]] · [[src/View/Seo]]
- Standard library and packages: Std.Html.Build, Std.Html.

## Invariants

- The result line says when the match was only by a similar name.
- A search shows the registry words it was read as, and offers the pages it seems to ask for ("¿Buscabas esto?").
- When a listing finds nothing, cards of the other kind of record that match exactly are shown with it.

## Referenced by

[[src/Web/Handlers]] · [[src/_MOC]]
