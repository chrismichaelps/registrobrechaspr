---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, view]
---

# View.Pages.States

Source: `src/View/Pages/States.pudu`

The federal reports of the whole country on a map, and the reports of one state, one page at a time.

## Interface

- `fn index(siteUrl: Str, asked: &Filters.Reports, measure: &Country.Measure, country: &Country.Country, names: &Array[Country.Named], found: &Option[Country.Found]) -> Html.Html` - the page at `/estados-unidos`: the map and every state, with the source and the limits of the list. The map has two measures: the count of reports (default) and, with `?medida=habitantes`, the count per 100,000 residents. Below the map, `signers` lists the organization names that sign the most reports (up to `NAMES_SHOWN`, 10), each linking to its national page. With a search (`?q=`) it lists the reports of any state whose organization name matches.
- `fn render(siteUrl: Str, asked: &Filters.Reports, state: &Country.Detail) -> Html.Html` - the page at `/estados-unidos/:slug`: the reports of a state, with a search, a year filter, pages, and charts. It links to its CSV file (`Links.stateTable`, the `STATE_CSV` route).
- `fn signer(siteUrl: Str, found: &Country.Profile) -> Html.Html` - the national organization page at `/estados-unidos/organizacion/:slug` (`SIGNER`): every federal report signed with one name, in any state, with its figures, the reports, a citation, and the way to the letter and plan pages.
- Private: `scale` (one of the two map measures), `download` (a file link), `signers` (the names that sign most reports), `row` (one report), `pager` (the pages before and after), `filings` (the count of a search's reports), `naming` (the search's words in a title), and the constants `RESIDENTS` (where the population figures come from), `OUTLINES` (where the outlines come from), `NAMES_SHOWN` and `PEOPLE` (what a count of people means).

## Depends on

- [[src/Constants/Routes]] · [[src/Constants/App]] · [[src/Constants/Limits]] · [[src/Domain/Country]] · [[src/Domain/Filters]] · [[src/Utils/Dates]] · [[src/Utils/Numbers]] · [[src/Utils/Query]] · [[src/View/Components/Charts]] · [[src/View/Components/CountryMap]] · [[src/View/Components/Filters]] · [[src/View/Components/Icons]] · [[src/View/Components/Parts]] · [[src/View/Components/Sharing]] · [[src/View/Layout]] · [[src/View/Links]] · [[src/View/Seo]]
- Standard library and packages: Std.Html.Build, Std.Html.

## Invariants

- The count of people is stated with the rule in `PEOPLE`: everyone in a report is counted, wherever they live, and the state is the one the organization gave.
- A state with no reports loaded answers not found, as the database says.
- Every state is loaded. A report with no count of people shows «Personas sin precisar».
- The search at `/estados-unidos?q=…` finds reports of every state by organization name (`Api.Registry.everywhere`). When nothing is found, the page offers the same search as a button (`Parts.elsewhere`).
- `/estados-unidos/puerto-rico` is not a page here; it redirects to the breaches of the registry ([[src/Constants/Routes]]).
- The source and its limits are named on the page: health information only, and reports of 500 or more people.
- A report's logo is shown through `Parts.logo` only when the report has one; the page never fetches it from elsewhere.
- The national organization page is indexed only when its name signed more than one report; a single report is already on its state's page. Its structured data is the trail from `/estados-unidos`.
- The national page's count of states and people is shown as «—» when no people are counted.
- The map's embeddable version (`/insertar`) uses the `?medida=habitantes` view of this page for its rates chart.

## Referenced by

[[src/Web/Handlers]] · [[src/_MOC]]
