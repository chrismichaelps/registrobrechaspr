---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, view]
---

# View.Pages.Texts

Source: `src/View/Pages/Texts.pudu`

Prose pages: manifesto (titled "Acerca del registro"), criteria, sources, open data, legal notice, accessibility, the glossary, and the failure page.

## Interface

- `fn manifesto(siteUrl: Str) -> Html.Html`, `criteria`, `accessibility`, `glossary`, `data`, `legal`.
- `fn sources(siteUrl: Str, library: &Registry.Library) -> Html.Html` - every source, grouped by kind, with what it supports.
- `fn problem(siteUrl: Str, path: Str, found: &Problem.Problem) -> Html.Html`.
- Private: `support` (the cases and pages that rest on a source) and `reference` (one source).

## Depends on

- [[src/Constants/Routes]] · [[src/Domain/Case]] · [[src/View/Components/Adjustments]] · [[src/Domain/Certainty]] · [[src/Domain/Problem]] · [[src/Domain/Registry]] · [[src/Utils/Dates]] · [[src/View/Components/Icons]] · [[src/View/Components/Parts]] · [[src/View/Components/Sources]] · [[src/View/Glossary]] · [[src/View/Layout]] · [[src/View/Pages/CaseDetail]] · [[src/View/Seo]]
- Standard library and packages: Std.Html.Build, Std.Html, Std.Option.

## Invariants

- The sources page groups sources in a fixed order of eight kinds. A kind with no source is left out.
- Each source names its publisher, its access date, and its publication date when known.
- Each source lists the cases it supports, each linked to its page. Sanctions and threats pages are listed when the source supports them. A source that supports more than three items folds its list.
- The sources page also lists what the registry cannot know, what is pending or unverified, and what was excluded.
- Each source shows its file and archived copy through [[src/View/Components/Sources]].
- The criteria page ends with the section "Quién está detrás" (address `#responsable`), which the footer links to. It names the author, says the site is independent and not an official page, and links two profiles.
- The manifesto (`/manifiesto`, English `/en/purpose`, linked from the footer) says what the problem is, why the registry is needed, what it is for, its principles and limits, and how the assistant works. Its section `#asistente` (`Routes.ASSISTANT`) explains the assistant: a small model built from scratch in Pudu, trained on 3,500-plus example phrases over 42 intentions; it never writes free text, and English works by keywords. The assistant's page links to that section. `/acerca` and `/acerca-de` lead to the manifesto; `/quienes-somos` and `/autor` still lead to the author section of the criteria page.
- The reason of an unavailable dependency is kept out of the page (see Web.Respond).
- The accessibility page (`/accesibilidad`, anchor `#opciones`) holds the reading panel drawn by [[src/View/Components/Adjustments]], which the round link opens as a window on every page, and a statement: the panel is an extra aid, it does not replace a well-built site or a person's own tools, and no certification is claimed.

## Referenced by

[[src/Web/Handlers]] · [[src/Web/Respond]] · [[src/_MOC]]
