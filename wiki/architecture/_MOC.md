---
type: moc
tags: [moc, architecture]
aliases: [Architecture]
date: 2026-12-22
---

# Architecture

## Layers

Dependencies point down this table only. A module imports from its own layer or from a layer
below it. There are no cycles.

| # | Layer | Folder | Holds |
| --- | --- | --- | --- |
| 0 | Constants | `Constants/` | paths, limits, codes, cache policies |
| 1 | Utils, Assistant | `Utils/`, `Assistant/` | pure helpers: text, time, normalization; the question words and the classifier |
| 2 | Domain | `Domain/` | records and sums of the business, `Problem` |
| 2b | Validation | `Validation/` | checks of form fields and sealed reports before a service reads them (Check, Question, Tip) |
| 3 | Config | `Config/` | settings read from the environment and validated |
| 4 | Api | `Api/` (Gateway, Registry) | HTTPS clients for the database functions |
| 5 | Services | `Services/` (Runtime, Registry, Tips) | use cases: pages, catalogs, tip intake |
| 6 | App | `App/` (Messages, Pipeline, Handlers, Assembly) | messages, pipeline, handlers, mediator wiring |
| 6 | View, Feeds | `View/`, `Feeds/` | pure rendering of values; feeds and sitemap |
| 7 | Web | `Web/` | router, context, responses, platform adapter |
| 8 | Main | `Main` | process start |

`View/` never calls a service. It renders the values it receives. `Api/` never decides business
rules. It moves typed values over HTTPS and maps failures to `Problem`.

## Request flow

1. A route reaches the router in `Web/`.
2. A handler turns the request into a mediator message.
3. The pipeline logs the message and raises alarms for faults and unavailable dependencies, then
   calls a service. It does not validate or guard. Form fields are checked in `Validation/` before a
   service reads them, and again in the database function.
4. The service calls the gateway, which runs one database function.
5. The result is decoded into a page type.
6. `View/` produces the HTML and `Web/` adds headers and cache policy. On the way out, the memory keeps
   shared answers, and compression shrinks them for visitors who accept gzip ([[architecture/PERFORMANCE]]).

## Languages

Pages are written once, in Spanish (`View/`, `Web/`, the same handlers for every address). The server
translates the finished page before it is written: `View/Telling.pudu` applies the catalogue `locale/en.tsv`
through `Locale/Catalogue.pudu` (exact text, then numbers `{}`, then any text `{*}`, then comma lists). The
addresses of each page pair up in `View/Links.pudu`. Texts written by the database come in English through
`in_language`. A text with no entry stays Spanish. Adding a language is a `.tsv` file and its address names.
See [[decisions/ADR-0020-spanish-source-translated-by-the-server]].

## Pages

- [[architecture/PERFORMANCE]] — one round trip per page, caching, pagination, counts.
- [[architecture/SECURITY]] — private schemas, public functions, content policy, the one public write, the question page.
- [[architecture/TRAINING]] — how the question model is trained, checked, and written.
- [[architecture/EDGE]] — the Cloudflare Workers copy: the WebAssembly build, readings, deploy, cache, limits.
- [[grammar/pudu]] — language conventions.
- [[decisions/_MOC]] — why the data layer is shaped this way, and why answers come from records.

## Referenced by

[[00-INDEX]]
