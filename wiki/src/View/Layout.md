---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, view]
---

# View.Layout

Source: `src/View/Layout.pudu`

The document every page is rendered inside: head, notice strip, top bar with navigation, main landmark, footer. There is one layout function; the earlier variant with its own opening for the top bar is gone.

## Interface

- `fn page(siteUrl: Str, meta: &Seo.Meta, content: Array[H.Node]) -> Html.Html` - the only entry point.
- Private: the navigation, the footer columns, the notice strip, the header, the round link that opens the reading panel, the brand over a light or a dark ground, and the asset links.

## Depends on

- [[src/Constants/App]] · [[src/Constants/Routes]] · [[src/Utils/Query]] · [[src/View/Components/Icons]] · [[src/View/Seo]]
- Standard library and packages: Std.Html.Build, Std.Html.

## Invariants

- The page has a skip link to `#contenido` and a menu that works without scripts.
- The notice strip above the top bar links to the sources page on every page. A round link, «Opciones de accesibilidad», is fixed at the lower right, above the assistant button. It opens the reading panel as a window over the page, and without scripts it is a link to `/accesibilidad#opciones`. The choices are kept in `localStorage` under `ajustes` and applied by a small blocking script in the head ([[src/View/Components/Adjustments]]).
- The footer has three columns: Registro; Protección, which lists the guides, the reader («Entienda su carta»), the plan, the abroad page, the map of federal reports by state, the question page, the glossary, the followed organizations, the deadlines, and the report page; and Proyecto, which lists the manifesto, criteria, sources, research, open data, accessibility, and legal notice.
- The footer credits the author with a link to `/criterios#responsable`. It carries no download links; the RSS link is the only feed in the footer.
- At 1130 px or less the top bar becomes a menu (`.menu` in `site.css`, opened by a button that stays on one line). The name suggestions in the home banner are readable on white and are scrolled into view by `site.js`.
- The brand is `mark.svg` on the white top bar and `mark-light.svg` on the dark footer (ADR-0010).
- The page carries no seal and makes no claim to be an official site.
- The icon, brand, stylesheet, and script addresses carry the asset version.
- The header has a bell on every page (class `bell`). It links to `/mis-organizaciones`, carries the number of followed organizations, and rings red when one has news. The menu links there too. The script reads the list from the bell's `data-source` (`/mis-organizaciones/lista`); see [[src/View/Pages/Organizations]].
- The assistant: a round link at the bottom right of every page except `/preguntar`. It links to `/preguntar?sobre=<slug>` when the page has an organization (`Seo.Meta.about`). The script turns it into a dialog; without scripts it is a plain link ([[src/View/Pages/Ask]]).
- Only `public-sans.woff2` is preloaded.

## Referenced by

[[src/View/Pages/CaseDetail]] · [[src/View/Pages/Cases]] · [[src/View/Pages/Guides]] · [[src/View/Pages/Home]] · [[src/View/Pages/Organizations]] · [[src/View/Pages/Reports]] · [[src/View/Pages/Texts]] · [[src/View/Pages/Tip]] · [[src/_MOC]]
