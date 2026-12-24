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
- `type Demand = { name: Str, said: Str }` - something a field must meet: the name the script tests it by, and the sentence said when it is not met.
- The demands of each field are the constants `ORGANIZATION` (filled, least), `SOURCE` (scheme, site), `DETAIL` (filled, least, impersonal) and `CONTACT` (mail).

## Field checks

- Each field has its demands written hidden under it, as a list (`ul.demands`, one `li` per demand with `data-demand`). The script shows every demand that is not met under its field, and the wording is the one in the page, not the server's.
- A wrong field is marked with `aria-invalid="true"`, and its `aria-describedby` points at its hint and its demands.
- The demands are checked when a person leaves a field (`change`), and then while it is corrected (`input`), until no field is marked. On submit every field is checked again; the first wrong one takes focus and the message «Revise los campos marcados.» is shown.
- The form is `novalidate`, so the browser's own bubbles do not compete with these messages.
- The server cannot check these demands: the report arrives sealed, so the browser is the only place that can see the text. The server checks only the shape of the sealed parts.

## Depends on

- [[src/Constants/Limits]] · [[src/Constants/Routes]] · [[src/Domain/Problem]] · [[src/View/Components/Parts]] · [[src/View/Layout]] · [[src/View/Seo]]
- Standard library and packages: Std.Html.Build, Std.Html.

## Invariants

- The form fields have no `name`. The browser seals the text with `key` and sends only `sello` and the trap field.
- A refused send is shown as one sentence, from the problem.
- The trap field is hidden from people and has `tabindex="-1"`.

## Referenced by

[[src/Web/Handlers]] · [[src/_MOC]]
