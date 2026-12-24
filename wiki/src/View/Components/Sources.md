---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, view]
---

# View.Components.Sources

Source: `src/View/Components/Sources.pudu`

A source as it was read: its title linked to the original, the file and its archived copy when
there are any, and the fingerprint that lets anyone check the file later.

## Interface

- `fn title(item: &Case.Source) -> H.Node` - the title linked to the original, with an "Oficial" tag for official sources.
- `fn evidence(item: &Case.Source) -> H.Node` - the file's format, pages, and size, the archived copy, and the fingerprint in a closed details block.
- `fn size(bytes: Int) -> Str` - a file size as people say it: kilobytes up to one megabyte, then megabytes with one decimal.

## Depends on

- [[src/Constants/Routes]] · [[src/Domain/Case]] · [[src/Utils/Dates]] · [[src/Utils/Numbers]] · [[src/View/Components/Icons]] · [[src/View/Components/Parts]]
- Standard library and packages: Std.Html.Build.

## Invariants

- The fingerprint is shown as text, never as an image, and the page says how it was taken (SHA-256, with the access date).
- The fingerprint has a link to its plain meaning in [[src/View/Glossary]].
- A source with neither a file nor an archived copy shows nothing.
- Links to documents and archived copies carry `rel="noopener nofollow"`.

## Referenced by

[[src/View/Pages/CaseDetail]] · [[src/View/Pages/Texts]] · [[src/_MOC]]
