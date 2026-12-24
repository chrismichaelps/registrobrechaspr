---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, constants]
---

# Constants.App

Source: `src/Constants/App.pudu`

Names, versions, and fixed facts of the product: the site name, tagline, description, theme colour, asset version, the population used for the scale on the home page, and the file of the question model.

## Interface

- `const SITE_NAME: Str`, `TAGLINE`, `DESCRIPTION` - names and text shown in titles, feeds, and structured data.
- `const THEME_COLOR: Str` - the browser theme colour, `#0b2545`.
- `const ASSET_VERSION: Str` - query suffix on every style, script, icon, brand, and picture address (`"37"`). A change to any of those files means raising it.
- `const AUTHOR: Str`, `AUTHOR_CODE`, `AUTHOR_PROFILE` - the author's name and the two profile addresses shown in the footer credit and on the criteria page.
- `const QUESTION_MODEL: Str` - the file the training in `model/` writes and the question page reads at start (`model/preguntas.json`).
- `const POPULATION: Int` - `3175130`, the people living in Puerto Rico on July 1, 2026, by the U.S. Census Bureau estimate the sources page cites as `censo-poblacion`.

## Depends on

- Nothing inside `src/`.

## Invariants

- The name is used in titles, feeds, and structured data.
- `POPULATION` changes only together with its source on the sources page.
- The author's name and profiles change only when the author's own details change.

## Referenced by

[[src/App/Logging]] · [[src/Feeds/Factory]] · [[src/View/Layout]] · [[src/View/Pages/Home]] · [[src/View/Seo]] · [[src/_MOC]]
