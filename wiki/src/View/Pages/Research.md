---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, view]
---

# View.Pages.Research

Source: `src/View/Pages/Research.pudu`

The page for the press and for researchers, at `/investigar`: where to get the data, how to check a
figure, how to cite the registry, and what each column of the open files means.

## Interface

- Links to the national health breach reports (`Routes.COUNTRY`) and to the sanctions (`Routes.SANCTIONS`).

- `const DICTIONARY: Array[(Str, Str)]` - each column of the open files, in order, with what it holds.
- `fn render(siteUrl: Str) -> Html.Html`.
- `fn undocumented() -> Array[Str]` - the columns of the open files that the dictionary leaves out. It is empty when the dictionary is complete.

## Depends on

- [[src/Constants/App]] · [[src/Constants/Routes]] · [[src/Feeds/Factory]] · [[src/View/Components/Icons]] · [[src/View/Components/Parts]] · [[src/View/Layout]] · [[src/View/Seo]]
- Standard library and packages: Std.Html.Build, Std.Html.

## Invariants

- Every column of the open files has a line in the dictionary. A test checks it through `undocumented`.
- The page says what the figures are not: people are counted per case, not per person; a missing count is not zero.
- A date column names its precision, so a month or a year is not read as a day.
- The citation text is copied from [[src/Constants/App]] and the site address.

## Referenced by

[[src/Domain/Vocabulary]] · [[src/Web/Handlers]] · [[src/View/Layout]] · [[src/View/Pages/Home]] · [[src/_MOC]]
