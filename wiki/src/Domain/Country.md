---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, domain]
---

# Domain.Country

Source: `src/Domain/Country.pudu`

The health breach reports made to the federal government, state by state, for the whole country. They are kept apart from the registry's cases and are never counted with Puerto Rico's totals.

## Interface

- `type State` - a state with its code, address name, Spanish name, number of reports, and number under investigation.
- `type Country` - every state and the day the list was read.
- `type Report`, `Year`, `Cause`, and `Detail` - one report, the reports of a year, the reports that name a cause, and one page of a state's reports with the totals they sum to. `Report` carries `logo: Option[Str]`, the path of the organization's logo when one is kept, `state: Option[Str]` (none for the reports that name no state), and `people: Option[Int]` (none when the list gives no count).
- `type Found` - one page of a nationwide search: the number found, the pages, and the reports.
- `const PORTAL` - where the federal reports are published.
- `const PUERTO_RICO` (`"PR"`) - the code of Puerto Rico, whose cases are the registry itself.
- `fn listed(country: &Country) -> Int` - reports of the whole country.
- `fn most(country: &Country) -> Int` - the highest number of reports a state has.
- `fn mentioned(words: &Array[Str], country: &Country) -> Array[State]` - every state that the words name; the whole country alone gives the five states with most reports. Puerto Rico is never named.
- `fn spoken(name: Str) -> Str` - a state's name inside a sentence (`el Distrito de Columbia`).
- `fn entityName(slug: Str) -> Str` and `fn causeName(slug: Str) -> Str` - how a kind of organization and a cause are said.
- `fn yearChoices(years: &Array[Year]) -> Array[Case.Choice]` - the years as filter values, the latest first.

## Depends on

- [[src/Domain/Case]] · [[src/Utils/Numbers]]
- Standard library and packages: Std.Json.

## Invariants

- Federal reports are never added to the registry's totals.
- A logo is shown only when one is kept for the report; otherwise the organization's initials stand in its place.
- A count of people includes everyone in a report, wherever they live.
- Reports that name no state are not counted on the map.
- The counts are not adjusted for population.
- A report with no count of people has `people` none and is shown as «Personas sin precisar».
- Six reports repeated in the federal list are kept, told apart by the `copy` column.
- A report with no kind or cause is shown as not stated (`sin-precisar`).

## Referenced by

[[src/App/Messages]] · [[src/Feeds/Crawl]] · [[src/View/Components/CountryMap]] · [[src/View/Pages/States]] · [[src/_MOC]]
