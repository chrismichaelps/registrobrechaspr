---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, view]
---

# View.Letter

Source: `src/View/Letter.pudu`

Two letters: one asking an organization what it exposed, with the reader's details left in brackets, and one answering a letter the reader received.

## Interface

- `fn text(card: &Case.Card) -> Str` - the letter text.
- `fn block(card: &Case.Card) -> H.Node` - the section with a copy button.
- `fn reply() -> H.Node` - the section «Responda a la organización» for a letter received. It asks the same four questions and leaves the organization's name in brackets.
- `const ANCHOR: Str` - `"carta"`, the id of the letter section. Answers link to `#carta` on a case page.
- `fn mail(card: &Case.Card) -> Str` - a `mailto:` address with the letter as its body and no recipient. Breach pages show it as the button «Escribir por correo».

## Depends on

- [[src/Constants/Routes]] · [[src/Domain/Case]] · [[src/Utils/Dates]] · [[src/View/Components/Icons]]
- Standard library and packages: Std.Html.Build, Std.Url.

## Invariants

- The letter tells the reader not to include a Social Security number.
- Health and insurance sectors add a request for a health disclosure copy under HIPAA.
- The mail address names no recipient; the reader chooses one.
- The section has the id `carta` (`ANCHOR`).
- The section links to the notice deadlines at `/plazos` ([[src/View/Pages/Deadlines]]).
- The reply names no organization; the reader writes it in brackets.

## Referenced by

[[src/View/Pages/CaseDetail]] · [[src/View/Pages/Reader]] · [[src/_MOC]]
