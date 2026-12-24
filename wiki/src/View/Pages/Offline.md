---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, view]
---

# View.Pages.Offline

Source: `src/View/Pages/Offline.pudu`

The page at `/sin-conexion`: what a phone shows when a page is asked for and there is no connection. It lists the guides, which the worker keeps on the device.

## Interface

- `fn render(siteUrl: Str) -> Html.Html` - the page.

## Depends on

- [[src/Constants/Routes]] · [[src/View/Components/Parts]] · [[src/View/Guidance]] · [[src/View/Layout]] · [[src/View/Links]] · [[src/View/Seo]]
- Standard library and packages: Std.Html.Build, Std.Html.

## Invariants

- Not indexed (`indexable` is false), and not in the sitemap.
- Each link goes to a guide at `/guias/<slug>`, which the worker keeps for offline use.

## Referenced by

[[src/Web/Worker]] · [[src/_MOC]]
