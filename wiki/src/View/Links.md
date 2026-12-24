---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, view]
---

# View.Links

Source: `src/View/Links.pudu`

The address of each record and of each page with a choice in its query.

## Interface

- `fn caseOf(card: &Case.Card) -> Str` - breach or incident prefix plus slug.
- `fn organization(slug: Str) -> Str`.
- `fn feedOf(slug: Str) -> Str` - the news feed of one organization, `/organizacion/<slug>/rss.xml`.
- `fn guide(slug: Str) -> Str`.
- `fn plan(person: Str, guides: &Array[Str]) -> Str` - `/plan` with `para=<person>` and each guide slug as `?<slug>=1`.
- `fn deadlines(home: Str) -> Str` - `/plazos` with `residencia=<home>`.
- `fn state(slug: Str) -> Str` - the reports of one state, `/estados-unidos/<slug>` (`Routes.STATE_PREFIX`).
- `fn everywhere(query: Str) -> Str` - the nationwide search, `/estados-unidos?q=<query>`.

## Depends on

- [[src/Constants/Routes]] · [[src/Domain/Case]] · [[src/Utils/Query]]

## Invariants

- Breaches and incidents live under different addresses.
- The plan address names the person and the guides. Its page is never cached ([[src/View/Pages/Plan]]).

## Referenced by

[[src/Feeds/Crawl]] · [[src/Feeds/Factory]] · [[src/View/Components/Cases]] · [[src/View/Components/Organizations]] · [[src/View/Pages/Abroad]] · [[src/View/Pages/CaseDetail]] · [[src/View/Pages/Guides]] · [[src/View/Pages/Home]] · [[src/View/Pages/Offline]] · [[src/View/Pages/Organizations]] · [[src/View/Pages/Reports]] · [[src/View/Seo]] · [[src/Web/Handlers]] · [[src/_MOC]]
