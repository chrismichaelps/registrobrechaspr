---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, domain]
---

# Domain.Vocabulary

Source: `src/Domain/Vocabulary.pudu`

The words people type and the words the registry uses for the same thing, and the pages a search
seems to ask for. It lets a search written in everyday words find a case, or send the reader to a
page of the site.

## Interface

- `type Topic = { path: Str, label: Str }` - a page the search seems to ask for.
- `fn plain(query: Str) -> Str` - the search with each everyday word replaced by the registry's word; other words stay as typed.
- `fn topics(query: Str) -> Array[Topic]` - the pages whose listed words appear in the search.
- Private: `SAID` (everyday word to registry word) and `TOPICS` (page, label, and its words).

## Depends on

- [[src/Constants/Routes]]
- Standard library and packages: Std.Option, Std.Text.

## Invariants

- An everyday word is matched in lowercase. A word with no entry is kept as typed.
- A topic matches when any of its words is in the search, in lowercase.
- The topics are the research page, the sources, the guides, the sanctions, the deadlines, and the open data.
- The page the search is sent to is always one of the routes in [[src/Constants/Routes]].

## Referenced by

[[src/View/Pages/Cases]] · [[src/Web/Handlers]] · [[src/_MOC]]
