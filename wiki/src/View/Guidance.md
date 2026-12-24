---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, view]
---

# View.Guidance

Source: `src/View/Guidance.pudu`

The guides for a person whose data was exposed: one per kind of data or risk, each with steps and a warning.

## Interface

- `type Step = { heading, body, link, linkName, phone: Str }`.
- `type Guide = { slug, icon, title, lede: Str, steps: Array[Step], warning: Str }`.
- `fn all() -> Array[Guide]` - most urgent first.
- `fn find(slug: Str) -> Option[Guide]`.

## Depends on

- Nothing inside `src/`.

## Invariants

- A step with a link names the page it links to.
- Each guide ends in a warning sentence.
- A step may give a telephone number (`phone`); it is empty when none is given.
- The first guide has a step on freezing a minor's credit, for a child under 16 named in a breach.

## Referenced by

[[src/Feeds/Crawl]] · [[src/View/Pages/Guides]] · [[src/View/Pages/Home]] · [[src/Web/Handlers]] · [[src/_MOC]]
