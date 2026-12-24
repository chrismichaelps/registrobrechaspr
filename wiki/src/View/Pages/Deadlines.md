---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, view]
---

# View.Pages.Deadlines

Source: `src/View/Pages/Deadlines.pudu`

The page at `/plazos`: choose the kind of organization, the place where the person lives, and the day the breach was found, and see the date each duty falls on. It also lists every deadline in one table. Moved here from [[src/View/Pages/Guides]].

## Interface

- `fn render(siteUrl: Str, asked: &Deadline.Asked, today: Dates.Day) -> Html.Html` - the page. With a day, it shows each duty for that place and its date; without one, only the form and the table.
- Private: `form` (three fields: `entidad`, `residencia`, and `desde`), `reckoned`, `falling`, `table`, and `refused` (a day that is not real, or before 2006-01-01, or after today, is refused).

## Depends on

- [[src/Constants/Routes]] · [[src/Domain/Deadline]] · [[src/Utils/Dates]] · [[src/Utils/Numbers]] · [[src/View/Components/Parts]] · [[src/View/Layout]] · [[src/View/Seo]]

## Invariants

- It works without scripts: the form is a plain GET to `/plazos?entidad=&residencia=&desde=`.
- The place field (`residencia`) offers Puerto Rico and Florida. The address of Florida is `Links.deadlines(Deadline.FLORIDA)`.
- A page with a day is not cached: the handler answers it uncached ([[src/Web/Handlers]]). A page without one is cacheable.
- It is not indexed when a day is given.
- A rule with a text on file links to that text; otherwise only its name is shown.
- The table lists every rule, federal and of both places, in one table.
- The page states that it is general information and not legal advice.

## Referenced by

[[src/Web/Handlers]] · [[src/View/Letter]] · [[src/View/Pages/Abroad]] · [[src/View/Pages/Guides]] · [[src/View/Pages/Reader]] · [[src/_MOC]]
