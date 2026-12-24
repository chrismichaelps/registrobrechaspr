---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, view]
---

# View.Glossary

Source: `src/View/Glossary.pudu`

The technical words of the registry, said plainly. Some terms are the causes of a case, so a case
page can explain its own cause in one sentence.

## Interface

- `type Term = { slug: Str, name: Str, meaning: Str }`.
- `const TERMS: Array[Term]` - every term, in reading order.
- `fn meaningOf(slug: Str) -> Option[Str]` - the meaning of a term, when one is known.

## Depends on

- Standard library and packages: Std.Option.

## Invariants

- A cause that a case may carry keeps the slug the registry gives it (for example `ransomware`, `phishing`, `configuracion`). Its meaning is shown on the case page.
- A term's slug is also its anchor on the glossary page, so `#sha-256` links to the fingerprint term.

## Referenced by

[[src/View/Components/Sources]] · [[src/View/Pages/CaseDetail]] · [[src/View/Pages/Texts]] · [[src/_MOC]]
