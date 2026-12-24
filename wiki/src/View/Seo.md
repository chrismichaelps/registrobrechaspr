---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, view]
---

# View.Seo

Source: `src/View/Seo.pudu`

Head tags and structured data for each page: title, description, robots, canonical, Open Graph, the picture a shared link shows, and JSON-LD.

## Interface

- `type Meta = { title, description, path, indexable, structured, about }`. `about` is the slug of the organization the page is about, or empty; the assistant button in [[src/View/Layout]] uses it as `?sobre=`.
- `fn meta(title, description, path) -> Meta`.
- `fn head(siteUrl: Str, page: &Meta) -> Array[H.Node]`.
- `fn website(siteUrl: Str) -> Json.Json`, `fn trail(siteUrl: Str, steps: &Array[Routes.Link]) -> Json.Json` (the breadcrumb), `fn dataset(siteUrl: Str) -> Json.Json`, `fn article(siteUrl: Str, detail: &Case.Detail) -> Json.Json`.

## Depends on

- [[src/Constants/App]] · [[src/Constants/Routes]] · [[src/Domain/Case]] · [[src/View/Links]]
- Standard library and packages: Std.Html.Build, Std.Json, Std.Option.

## Invariants

- Structured data writes every `<` as `\u003c`.
- The search action on the website data points at the breaches listing.
- A filtered listing is `noindex,follow`; the others are `index,follow`.
- A page about an organization announces that organization's news feed in the head (`alternate`, RSS).
- The picture of a shared link is chosen by section (`preview`): a case, a guide or deadline, the data pages, the question page, or the general picture. Each is a 1200 by 630 JPEG under `/assets/brand/`, with `?v=` ([[src/Constants/App]]).

## Referenced by

[[src/View/Layout]] · [[src/View/Pages/Ask]] · [[src/View/Pages/CaseDetail]] · [[src/View/Pages/Cases]] · [[src/View/Pages/Guides]] · [[src/View/Pages/Home]] · [[src/View/Pages/Organizations]] · [[src/View/Pages/Reports]] · [[src/View/Pages/Texts]] · [[src/View/Pages/Tip]] · [[src/_MOC]]
