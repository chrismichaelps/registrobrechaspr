---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, view]
---

# View.Pages.Reports

Source: `src/View/Pages/Reports.pudu`

Providers, sanctions, threats, and statistics pages.

## Interface

- `fn providers(siteUrl: Str, items: &Array[Registry.Provider]) -> Html.Html`.
- `fn sanctions(siteUrl: Str, page: &Registry.Sanctions) -> Html.Html`.
- `fn threats(siteUrl: Str, page: &Registry.Threats) -> Html.Html`.
- `fn statistics(siteUrl: Str, report: &Registry.Report) -> Html.Html` - the statistics page, built from the statistics and the cases they were counted from.

## Depends on

- [[src/Constants/Routes]] · [[src/Domain/Case]] · [[src/Domain/Registry]] · [[src/Domain/Tally]] · [[src/Utils/Dates]] · [[src/Utils/Numbers]] · [[src/View/Components/Cases]] · [[src/View/Components/Charts]] · [[src/View/Components/Figures]] · [[src/View/Components/Icons]] · [[src/View/Components/Parts]] · [[src/View/Layout]] · [[src/View/Links]] · [[src/View/Seo]]
- Standard library and packages: Std.Html.Build, Std.Html.

## Invariants

- Advisory kinds are shown with their names from a fixed mapping.
- The map of the federal reports by state is on the statistics page in its own section, drawn by [[src/View/Components/CountryMap]].
- The statistics page shows, in order: headline figures with the CSV and JSON downloads; the yearly evolution, with a note that a rise does not by itself mean more attacks; every breach by reach; causes, origin, and risk; sector, size, owner, and organizations with more than one breach; kinds of data (the first ten); and the largest cases.
- Every chart counts breaches only, not incidents. The denominator is the number of published breaches.
- The page does not show a sum that a reader cannot trace to the cases on the page.

## Referenced by

[[src/Web/Handlers]] · [[src/_MOC]]
