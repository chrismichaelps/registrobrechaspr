---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, view]
---

# View.Pages.Home

Source: `src/View/Pages/Home.pudu`

The front of the registry: a hero banner with the search, a line for someone who got a letter about a Social Security number, the population scale, what was exposed, the gravest and newest breaches, guides, figures, incidents, and the evidence band.

## Interface

- `fn render(siteUrl: Str, home: &Registry.Home) -> Html.Html`.
- Private: the hero, the urgent line, the population scale, the exposed band, the latest and gravest breaches, guides, the figures section, incidents, and the evidence band.
- The figures section is built by [[src/View/Components/Figures]], the same functions the statistics page uses.

## Depends on

- [[src/Constants/App]] · [[src/Constants/Routes]] · [[src/Domain/Case]] · [[src/Domain/Registry]] · [[src/Utils/Dates]] · [[src/Utils/Numbers]] · [[src/View/Components/Cases]] · [[src/View/Components/Charts]] · [[src/View/Components/Figures]] · [[src/View/Components/Filters]] · [[src/View/Components/Icons]] · [[src/View/Components/Parts]] · [[src/View/Guidance]] · [[src/View/Layout]] · [[src/View/Links]] · [[src/View/Seo]]
- Standard library and packages: Std.Html.Build, Std.Html.

## Invariants

- Incidents are kept apart from breaches on this page.
- The population scale puts the people counted in breaches beside `Constants.App.POPULATION`. If the count is larger, the heading reads «Las cifras publicadas suman más que la población».
- The sum is of notices, not of different people: one person can appear in several breaches, and some cases include residents of other states. The label counts only breaches with a published figure; breaches without one are not added.
- The exposed band lists only the kinds of data people fear most that the registry has, each with a way out.
- The evidence band links the sources page, the research page, and the open data page. The open data page holds the CSV and JSON files.
- The figures section lists the causes with attacks from outside in the strong tone, and says what the tones mean.

## Referenced by

[[src/View/Pages/Reports]] · [[src/Web/Handlers]] · [[src/_MOC]]
