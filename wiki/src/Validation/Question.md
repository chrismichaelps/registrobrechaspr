---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, validation]
---

# Validation.Question

Source: `src/Validation/Question.pudu`

The fields of the question form, checked before anything reads them. The form is an address anyone can write, so its hidden fields are believed no more than the text.

## Interface

- `type Form = { text, about, earlier, after, year, sector, cause: Str }` - what the form sent: the text already cleaned, and each hidden field as it came.
- `type Trouble = { text, said: Str }` - a question that was not read: what was written, and the sentence of what to put right.
- `fn form(read: Callback.Transform[Str]) -> Form` - reads the form. The text is made legible ([[src/Utils/Text]]), collapsed, and cut to `Limits.QUESTION_READ` characters.
- `fn check(sent: Form) -> Result[Form, Str]` - the form when it may be answered, or the code of what is wrong with it.

## Rules

- The text is at most `Limits.QUESTION_MAX` (300) characters. A longer text gets `QUESTION_LONG`. This rule comes first, because it is the one a person can put right.
- The text holds no link: `://`, `www.`, `javascript:`, or `data:text` are refused with `QUESTION_LINKED`.
- Each hidden field is checked as a broken address (`BROKEN_ADDRESS`) when it is not well formed:
  - `sobre`, `tras`, `sector`, `causa`: empty, or a well-formed slug.
  - `antes`: empty, or up to six well-formed slugs ([[src/Domain/Question]] `isTrail`).
  - `ano`: empty, or four digits.

## Depends on

- [[src/Constants/Codes]] · [[src/Constants/Limits]] · [[src/Domain/Filters]] · [[src/Domain/Question]] · [[src/Utils/Callback]] · [[src/Utils/Text]] · [[src/Validation/Check]]
- Pudu validation library (rules, rule text checks, validator).

## Invariants

- A form that is not valid is answered by the web handler with 422, the form again, and what was written. Nothing of a broken address is kept.
- The checks run before the model reads the text and before any memory is read from the address.

## Referenced by

[[src/Web/Handlers]] · [[src/View/Pages/Ask]] · [[src/_MOC]]
