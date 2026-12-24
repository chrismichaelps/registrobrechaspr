---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, view]
---

# View.Pages.Guides

Source: `src/View/Pages/Guides.pudu`

The guide index and one guide on a banner. The deadlines and the plan are in [[src/View/Pages/Deadlines]] and [[src/View/Pages/Plan]].

## Interface

- `fn index(siteUrl: Str) -> Html.Html`.
- `fn render(siteUrl: Str, guide: &Guidance.Guide) -> Html.Html`.

## Depends on

- [[src/Constants/Routes]] · [[src/View/Components/Icons]] · [[src/View/Components/Parts]] · [[src/View/Guidance]] · [[src/View/Layout]] · [[src/View/Links]] · [[src/View/Seo]]
- Standard library and packages: Std.Html.Build, Std.Html.

## Invariants

- Each guide can be added to a plan at `/plan` ([[src/View/Pages/Plan]]).
- A guide's banner links back to the guide index.
- A step with a telephone number shows it as a `tel:` link beside the step's page link.

## Referenced by

[[src/Web/Handlers]] · [[src/_MOC]]
