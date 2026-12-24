---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, view]
---

# View.Components.Figures

Source: `src/View/Components/Figures.pudu`

The registry in figures, said the same way on the home page and on the statistics page: the headline figures, the yearly charts, the causes, and the risks. The functions take figures the page already holds; none of them reads the database.

## Interface

- `fn summary(totals: &Registry.Totals, years: &Array[Registry.Year], levels: &Array[Case.Choice]) -> H.Node` - four headline figures: breaches in the last year against the year before; breaches since 2010, with incidents counted apart; the share of breaches at the highest risk level; fines and settlements, with the number of organizations.
- `fn breachesByYear(totals: &Registry.Totals, years: &Array[Registry.Year]) -> H.Node` - breaches per year, with the day the totals were last updated.
- `fn peopleByYear(years: &Array[Registry.Year]) -> H.Node` - people reached per year.
- `fn bars(choices: &Array[Case.Choice], filter: Str) -> Array[Charts.Bar]` - choices sorted by count. With a filter name, each bar leads to the breaches with that choice.
- `fn counted(counts: &Array[Tally.Count], prefix: Str) -> Array[Charts.Bar]` - counts from [[src/Domain/Tally]] as bars. With a prefix, each bar leads to the prefix and the slug.
- `fn causes(choices: &Array[Case.Choice]) -> Array[Charts.Bar]` - causes sorted by count. Attacks from outside are strong; the rest are quiet.
- `fn causesLegend() -> H.Node` - the legend of the causes.
- `fn risks(choices: &Array[Case.Choice]) -> Array[Charts.Bar]` - risk levels from the highest to the lowest, each in its own `risk-` tone, leading to the breaches at that level.

## Depends on

- [[src/Constants/Routes]] · [[src/Domain/Case]] · [[src/Domain/Registry]] · [[src/Domain/Tally]] · [[src/Utils/Callback]] · [[src/Utils/Dates]] · [[src/Utils/Numbers]] · [[src/View/Components/Charts]]
- Standard library and packages: Std.Html.Build, Std.Option.

## Invariants

- The last year is the latest year in the series. A year that is missing counts as zero.
- The headline figure compares the last year with the year before it.
- The yearly charts name the last year and say what it includes up to the day the totals were updated.
- The links of causes and risks use the same filter names as the breaches list (`causa`, `riesgo`).

## Referenced by

[[src/View/Pages/Home]] · [[src/View/Pages/Reports]] · [[src/_MOC]]
