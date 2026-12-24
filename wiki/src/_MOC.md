---
type: moc
status: ACTIVE
date: 2026-12-23
tags: [moc, source]
aliases: [Source map]
---

# Source map

One page for each file under `src/`. Layers are listed bottom to top. An import goes only downwards:
a module imports from its own layer or from a layer below it, never from a layer above (see
[[architecture/_MOC]]). `View/` and `Feeds/` sit side by side and do not import each other's
pages; `Feeds/` reads `View/` for links and guidance.

## Constants (layer 0)

- [[src/Constants/App]] · [[src/Constants/Codes]] · [[src/Constants/Http]] · [[src/Constants/Limits]] · [[src/Constants/Routes]] · [[src/Constants/Supabase]]

## Assistant (layer 1)

- [[src/Assistant/Model]] · [[src/Assistant/Subject]] · [[src/Assistant/Words]]

## Utils (layer 1)

- [[src/Utils/Callback]] · [[src/Utils/Dates]] · [[src/Utils/Numbers]] · [[src/Utils/Query]] · [[src/Utils/Text]] · [[src/Utils/Wire]]

## Domain (layer 2)

- [[src/Domain/Advice]] · [[src/Domain/Case]] · [[src/Domain/Certainty]] · [[src/Domain/Country]] · [[src/Domain/Deadline]] · [[src/Domain/Filters]] · [[src/Domain/Manner]] · [[src/Domain/Notice]] · [[src/Domain/Problem]] · [[src/Domain/Question]] · [[src/Domain/Registry]] · [[src/Domain/Shapes]] · [[src/Domain/Tally]] · [[src/Domain/Tip]] · [[src/Domain/Vocabulary]]

## Validation (layer 2b)

- [[src/Validation/Check]] · [[src/Validation/Question]] · [[src/Validation/Tip]]

## Config (layer 3)

- [[src/Config/Settings]]

## Api (layer 4)

- [[src/Api/Registry]] · [[src/Api/Supabase/Gateway]]

## Services (layer 5)

- [[src/Services/Assistant]] · [[src/Services/Registry]] · [[src/Services/Runtime]] · [[src/Services/Tips]]

## App (layer 6)

- [[src/App/Assembly]] · [[src/App/Handlers/Registry]] · [[src/App/Logging]] · [[src/App/Messages]] · [[src/App/Pipeline]]

## View (layer 6)

- Layout and helpers: [[src/View/Answers]] · [[src/View/Family]] · [[src/View/Glossary]] · [[src/View/Layout]] · [[src/View/Manners]] · [[src/View/Guidance]] · [[src/View/Letter]] · [[src/View/Links]] · [[src/View/Plainly]] · [[src/View/Seo]]
- Components: [[src/View/Components/Adjustments]] · [[src/View/Components/Cases]] · [[src/View/Components/Charts]] · [[src/View/Components/CountryMap]] · [[src/View/Components/Figures]] · [[src/View/Components/Filters]] · [[src/View/Components/Icons]] · [[src/View/Components/Organizations]] · [[src/View/Components/Parts]] · [[src/View/Components/Sharing]] · [[src/View/Components/Sources]]
- Pages: [[src/View/Pages/Abroad]] · [[src/View/Pages/Ask]] · [[src/View/Pages/CaseDetail]] · [[src/View/Pages/Cases]] · [[src/View/Pages/Deadlines]] · [[src/View/Pages/Guides]] · [[src/View/Pages/Home]] · [[src/View/Pages/Offline]] · [[src/View/Pages/Organizations]] · [[src/View/Pages/Plan]] · [[src/View/Pages/Reader]] · [[src/View/Pages/Reports]] · [[src/View/Pages/Research]] · [[src/View/Pages/States]] · [[src/View/Pages/Texts]] · [[src/View/Pages/Tip]]

## Feeds (layer 6)

- [[src/Feeds/Crawl]] · [[src/Feeds/Factory]]

## Web (layer 7)

- [[src/Web/Access]] · [[src/Web/Contracts]] · [[src/Web/Handlers]] · [[src/Web/Heads]] · [[src/Web/Remember]] · [[src/Web/Respond]] · [[src/Web/Router]] · [[src/Web/Static]]

Public script (`public/`, not under `src/`), served at the root: [[src/Web/Worker]] (`trabajador.js`).

## Main (layer 8)

- [[src/Main]]

## Tests (`test/`, not part of the layers)

The suites live under `test/`, one folder per layer. They use invented records and a stubbed
database; no test calls the real database. Twelve suites, 266 checks in all.

- Assistant: what questions are taken to mean.
- Assistant conversation: follow-up questions, memory, and offers, in [[src/Domain/Dialogue]].
- Domain: filters, problems, and shapes shared through templates.
- Feeds: the registry in each open format.
- Services: the memory in front of the database, and tips.
- Validation: the question form and the sealed report are checked before any service reads them.
- Utils: dates, numbers, and texts as people read them.
- View: what pages say when a fact is unknown.
- Web: the whole site over a stubbed database.

## Referenced by

[[architecture/_MOC]] · [[00-INDEX]]
