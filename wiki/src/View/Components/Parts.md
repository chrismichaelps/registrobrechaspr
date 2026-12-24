---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, view]
---

# View.Components.Parts

Source: `src/View/Components/Parts.pudu`

The small pieces every page shares: banners and bands, headings, sections, links, logos, risk bars, certainty tags, figures, and empty states.

## Interface

- `fn intro(title: Str, lede: Str) -> H.Node` - the heading of a page, on a banner.
- `fn introUnder(crumb: H.Node, title: Str, lede: Str) -> H.Node` - the same, with a link above the heading.
- `fn banner(kind: Str, content: Array[H.Node]) -> H.Node` - a full-width banner. Its kind is set as `data-flag`, which the script reads to draw the cloth flag behind it (ADR-0011).
- `fn band(kind: Str, content: Array[H.Node]) -> H.Node` - a full-width coloured section.
- `fn section`, `text`, `external`, `onward`, `logo`, `certainty`, `figure`, `empty`, and `elsewhere(query)` - shown when a search of the registry finds nothing: links to the letter reader, a button that searches every state for the words, and the tip form.
- `fn risk(level: Int) -> H.Node` - four bars and the risk name.

## Depends on

- [[src/Domain/Case]] · [[src/Domain/Certainty]] · [[src/Utils/Text]] · [[src/View/Components/Icons]]
- Standard library and packages: Std.Html.Build.

## Invariants

- Risk is always shown as bars and a word, never colour alone (ADR-0009, kept by ADR-0010).
- External links carry `rel="noopener nofollow"`.
- A banner without scripts is a plain band. The cloth is drawn only when the script runs and WebGL is available; otherwise the banner keeps its plain band (ADR-0011).

## Referenced by

[[src/View/Components/Cases]] · [[src/View/Components/Organizations]] · [[src/View/Pages/CaseDetail]] · [[src/View/Pages/Cases]] · [[src/View/Pages/Guides]] · [[src/View/Pages/Home]] · [[src/View/Pages/Organizations]] · [[src/View/Pages/Reports]] · [[src/View/Pages/Texts]] · [[src/View/Pages/Tip]] · [[src/_MOC]]
