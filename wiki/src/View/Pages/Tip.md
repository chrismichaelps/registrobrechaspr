---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, view]
---

# View.Pages.Tip

Source: `src/View/Pages/Tip.pudu`

The form to report a possible breach, the problem of a refused send, and the thank-you page.

## Interface

- `fn render(siteUrl: Str, key: Str, subject: Str, problem: &Option[Problem.Problem]) -> Html.Html` -
  `key` is the public key the browser closes the report with.
- `fn thanks(siteUrl: Str) -> Html.Html`.

## Depends on

- [[src/Constants/Limits]] · [[src/Constants/Routes]] · [[src/Domain/Problem]] · [[src/View/Components/Parts]] · [[src/View/Layout]] · [[src/View/Seo]]
- Standard library and packages: Std.Html.Build, Std.Html.

## Invariants

- The form fields have no `name`. The browser seals the text with `key` and sends only `sello` and the trap field.
- A refused send is shown as one sentence, from the problem.
- The trap field is hidden from people and has `tabindex="-1"`.

## Referenced by

[[src/Web/Handlers]] · [[src/_MOC]]
