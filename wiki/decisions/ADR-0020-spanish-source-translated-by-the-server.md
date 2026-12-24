---
type: adr
status: ACCEPTED
date: 2026-12-23
tags: [adr, languages]
---

# ADR-0020 — Every page is written once, in Spanish; the server translates the finished page

## Context

The site was first written in Spanish only. An English version was then built as a second set of pages:
its own views (`src/View/English/`), its own handler module (`src/Web/English.pudu`), a translation service
(`src/Services/Translations.pudu`), and a translation record (`src/Domain/Translation.pudu`). Each change to a
Spanish page had to be made again in English, and the two could drift apart.

## Decision

- Every page is written once, in Spanish, by the same handlers and views.
- The English address of a page is served by the same handler. The server translates the finished page tree
  before it is written (`src/View/Telling.pudu`).
- The translation catalogue is `locale/en.tsv`, read by `src/Locale/Catalogue.pudu`. Each line is a Spanish text,
  a tab, and its English text. Lookup is in this order: the exact text; the text with numbers replaced by `{}`;
  a pattern with `{*}` for any text, the longest first; then a comma list of messages.
- The addresses of each page pair up in `src/View/Links.pudu`, so a link to the other language leads to the
  matching page. Each page declares `hreflang` for both.
- Texts written by the database come in English through the database function `in_language`
  (`src/Constants/Supabase.pudu`, `src/Api/Supabase/Gateway.pudu`).
- The separate English views, handlers, services, and records listed above are removed.

## Rationale

- One set of pages means a change to a page reaches both languages.
- A text with no catalogue entry stays in Spanish. It is never dropped, and the Spanish is never hidden.
- The catalogue is a plain text file that a person can read and correct.

## Consequences

- Adding a language is a new `.tsv` file with the same format, and the address names for that language in
  `src/View/Links.pudu`.
- Tests: `test/Locale` checks the catalogue format and lookup; `test/Web/EnglishTest.pudu` checks that no English
  page leaves Spanish text.
- Any text that is not in the catalogue shows in Spanish. Reviewing the catalogue is therefore a standing task.

## Alternatives considered

- **Separate English views and handlers.** Two sets to keep in step, and tested apart. Rejected; this is the
  arrangement that was removed.
- **Translating texts inside each view.** Every view would carry two languages. Rejected.

## Referenced by

[[decisions/_MOC]] · [[architecture/_MOC]] · [[CHANGELOG]]
