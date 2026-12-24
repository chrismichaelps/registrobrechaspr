---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, view]
---

# View.Pages.Plan

Source: `src/View/Pages/Plan.pudu`

The page at `/plan`: say for whom the plan is and which data was exposed, and get the steps of the chosen guides in the order they are due.

## Interface

- `fn render(siteUrl: Str, person: &Family.Person, chosen: &Array[Guidance.Guide]) -> Html.Html` - the form, and once something is chosen, the plan for that person.
- Private: `saved` (the section where the script lists the plans kept in this browser), `form` (a radio per person, an optional name, a checkbox per kind of data, a plain GET to `/plan?para=<person>&<guide slug>=1`), `plan` (the steps grouped by stage, with the person's own steps first), `row` (one step with its tick).
- Private `STAGES`: Today, This week, From now on, Only if misused, each taken from `Guidance.Pace`.
- Private `CHOICES`: the five kinds of data a visitor can mark, each tied to one guide.

## Depends on

- [[src/Constants/Routes]] · [[src/View/Components/Icons]] · [[src/View/Components/Parts]] · [[src/View/Family]] · [[src/View/Guidance]] · [[src/View/Layout]] · [[src/View/Pages/Guides]] · [[src/View/Seo]]

## Invariants

- The steps are the guides' steps, not new text, except where `View.Family` changes them for a minor or adds them for an older adult. Each step carries its pace from `View.Guidance`.
- Ticked steps are kept in the browser's `localStorage` under the key `planes`, as a list of `{person, title, name, href, done, total}`. Nothing is stored on the server.
- The optional name travels only in the URL fragment, which browsers do not send. Its field has no `name` attribute and stays hidden until the script shows it.
- A plan with a choice is not cached and not indexed; the empty form is.
- The page has a print button.
- The page is linked from the guides, the cases, the assistant, the reader, the abroad page, and the footer.

## Referenced by

[[src/Web/Handlers]] · [[src/View/Layout]] · [[src/View/Pages/Abroad]] · [[src/View/Pages/Reader]] · [[src/Feeds/Crawl]] · [[src/_MOC]]
