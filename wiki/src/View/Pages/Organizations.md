---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, view]
---

# View.Pages.Organizations

Source: `src/View/Pages/Organizations.pudu`

The directory of organizations, one organization with its cases on a profile banner with its logo, and the page of followed organizations.

## Interface

- `fn index(siteUrl: Str, asked: &Filters.Organizations, page: &Registry.Directory) -> Html.Html`.
- `fn render(siteUrl: Str, profile: &Registry.Profile) -> Html.Html`.
- `fn following(siteUrl: Str) -> Html.Html` - filled by the script from this browser's own list.
- Section «Si esta organización tenía sus datos» (`onward`) leads to the plan and the letter reader; it is not shown when the organization has no breaches. Incidents and other organizations' cases are counted apart, and no count of people is shown without breaches.

## Depends on

- [[src/Constants/Routes]] · [[src/Domain/Case]] · [[src/Domain/Filters]] · [[src/Domain/Registry]] · [[src/Utils/Numbers]] · [[src/View/Components/Cases]] · [[src/View/Components/Filters]] · [[src/View/Components/Organizations]] · [[src/View/Components/Parts]] · [[src/View/Layout]] · [[src/View/Links]] · [[src/View/Pages/CaseDetail]] · [[src/View/Seo]]
- Standard library and packages: Std.Html.Build, Std.Html.

## Invariants

- Followed organizations live only in the browser, in `localStorage`. Nothing about them is sent to the server, and there are no accounts and no emails. Clearing the browser's data loses the list.
- `siguiendo` holds the slugs. `siguiendo-visto` holds the case count text of each organization when the list was last seen. `siguiendo-revisado` holds the time of the last check and how many organizations have news.
- The script reads `/mis-organizaciones/lista`, which holds every organization, so the server never learns who is followed. It reads the list at once when an organization is followed, and otherwise at most once a day, and only if something is followed. Opening the list always reads it.
- A changed count turns the bell red ([[src/View/Layout]]) and marks the organization «Novedades desde su última visita». Opening the list marks what it shows as seen.
- The section `#avisos` on the list is hidden until the script shows it. It explains the periodic check of the service worker ([[src/Web/Worker]]) and offers the button «Activar avisos». The check runs at most once a day, only where the browser allows it.
- After «Seguir» on an organization's page, a status line links to the list. Each row of the list has a «Dejar de seguir» button.

## Referenced by

[[src/Web/Handlers]] · [[src/_MOC]]
