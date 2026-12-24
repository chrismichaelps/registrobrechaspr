---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, view]
---

# View.Pages.Abroad

Source: `src/View/Pages/Abroad.pudu`

The page at `/diaspora`, also answering `/florida`: what does not change for someone who left Puerto Rico, what to do first after a move, and the Puerto Rico and Florida rules side by side.

## Interface

- `fn render(siteUrl: Str) -> Html.Html` - the page.
- Private `CONTRASTS`: five points of the law (notice to people, notice to the authority, notice to credit agencies, fines, lawsuits), each with its Puerto Rico and Florida text. The table is built from them.

## Depends on

- [[src/Constants/Routes]] · [[src/Domain/Deadline]] · [[src/View/Components/Parts]] · [[src/View/Layout]] · [[src/View/Links]] · [[src/View/Seo]]
- Standard library and packages: Std.Html.Build, Std.Html.

## Invariants

- The Florida column states the rules of section 501.171: 30 days to notify people, with a possible 15-day extension; notice to the state's legal department when 500 or more people in Florida are affected; credit agencies without undue delay when more than 1,000 people are notified at once.
- The button to the deadlines opens `/plazos` for Florida (`Links.deadlines(Deadline.FLORIDA)`).
- The page says that the registry holds only cases of Puerto Rico, and that it is general information, not legal advice.
- The page links to the map of the federal reports at `/estados-unidos`, which covers every state and is never counted with the registry.
- The page links to the official texts of both laws (`Deadline.PUERTO_RICO_LAW`, `Deadline.FLORIDA_LAW`).

## Referenced by

[[src/_MOC]]
