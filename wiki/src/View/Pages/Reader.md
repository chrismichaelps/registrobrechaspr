---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, view]
---

# View.Pages.Reader

Source: `src/View/Pages/Reader.pudu`

The page at `/carta`: a letter about a breach, pasted in and explained inside the reader's own browser.

## Interface

- `fn render(siteUrl: Str) -> Html.Html` - the page.
- Private: `joined` (a list of words as one attribute, separated by `|`), `entry` (the text area, «Explicar mi carta», and «Ver un ejemplo»), `findings` (each part of the result, hidden until the script shows it).

## Depends on

- [[src/Constants/Routes]] · [[src/Domain/Notice]] · [[src/View/Components/Icons]] · [[src/View/Components/Parts]] · [[src/View/Guidance]] · [[src/View/Layout]] · [[src/View/Letter]] · [[src/View/Seo]]
- Standard library and packages: Std.Html.Build, Std.Html.

## Invariants

- The letter is read in the browser. The text area has no `name`, so a submit cannot send it in readable form, and nothing is stored.
- The words to match come from `Domain.Notice`, rendered into `data-words` and `data-denials` attributes. The script does the matching.
- Each part of the result (alarms, the sender, the data named, what is not said, the dates, the offer) is in the page and hidden until it applies.
- Each data clue links to its guide through its icon and `data-guide`.
- The result ends with the link to the plan at `/plan`, the deadlines, and the reply letter from `View.Letter.reply`.
- Without scripts the page shows only the plain guidance: how to read the letter by hand, and the link to the plan.
- The page says the result is orientative and may leave something out.

## Referenced by

[[decisions/ADR-0016-letters-and-alerts-in-the-browser]] · [[src/_MOC]]
