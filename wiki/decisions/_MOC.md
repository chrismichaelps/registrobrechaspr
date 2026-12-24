---
type: moc
tags: [moc, decisions]
aliases: [Decisions]
date: 2026-12-23
---

# Decisions

| Record | Title | Status |
| --- | --- | --- |
| [[decisions/ADR-0001-function-api]] | All SQL lives in database functions | ACCEPTED |
| [[decisions/ADR-0002-registry-schema]] | Normalized schema with precomputed counters | ACCEPTED |
| [[decisions/ADR-0003-breaches-and-incidents]] | Breaches and incidents in two separate records | ACCEPTED |
| [[decisions/ADR-0004-full-text-search]] | Full-text search first; trigram similarity as fallback | ACCEPTED |
| [[decisions/ADR-0005-kind-factories]] | One factory builds every kind | ACCEPTED |
| [[decisions/ADR-0006-private-folders]] | Schema and data are not published | ACCEPTED |
| [[decisions/ADR-0007-shared-callback-types]] | Function types are named by role in one module | ACCEPTED |
| [[decisions/ADR-0008-templates-for-record-shapes]] | Templates for shared record shapes; records extend them | ACCEPTED |
| [[decisions/ADR-0009-visual-identity]] | Flag palette, blue leads, risk as bars and a word, no seal | SUPERSEDED by ADR-0010 |
| [[decisions/ADR-0010-public-sans-identity]] | Public Sans, flat navy and blue and red, banners, a legible mark, no seal | AMENDED by ADR-0011 |
| [[decisions/ADR-0011-cloth-banner]] | The flag behind each banner is cloth, drawn by a shader; no on-page stop control (amended 2026-12-23) | ACCEPTED |
| [[decisions/ADR-0012-records-not-generated-text]] | A trained classifier and answers made of records, not generated text | ACCEPTED |
| [[decisions/ADR-0013-formal-neutral-spanish]] | Formal, neutral Spanish for every visible text; legal names kept | ACCEPTED |
| [[decisions/ADR-0014-assistant-over-every-page]] | One assistant conversation, server-made answers, reused in a dialog on every page | ACCEPTED |
| [[decisions/ADR-0015-reports-closed-in-the-browser]] | Reports are sealed in the visitor's browser; the server stores only the sealed text | ACCEPTED |
| [[decisions/ADR-0016-letters-and-alerts-in-the-browser]] | Letters are read, plans kept and alerts raised in the browser | ACCEPTED |
| [[decisions/ADR-0017-country-table-and-map]] | One table for the whole country, not one for Florida, and a map drawn in the page | ACCEPTED |
| [[decisions/ADR-0018-accessibility-panel]] | An own reading panel, drawn by the server and applied before the page is drawn | ACCEPTED |
| [[decisions/ADR-0019-joint-embedding-training]] | Joint-embedding predictive training is not used for the question model | NOT ADOPTED |
| [[decisions/ADR-0020-spanish-source-translated-by-the-server]] | Every page is written once, in Spanish; the server translates the finished page from a catalogue | ACCEPTED |
| [[decisions/ADR-0021-edge-worker-deployment]] | The site also runs on Cloudflare Workers as a WebAssembly program with no network | ACCEPTED |
| [[decisions/ADR-0022-visitor-limits]] | Crawlers and copying programs are refused; open data stays open to programs | ACCEPTED |
| [[decisions/ADR-0023-conversation-memory]] | The assistant keeps a short structured memory of the conversation, not the transcript | ACCEPTED |
| [[decisions/ADR-0024-form-validation]] | Form fields are checked by the Pudu validation library in a Validation layer | ACCEPTED |
| [[decisions/ADR-0025-owner-inbox]] | The owner reads reports with a local program, and is told by mail from the database | ACCEPTED |
| [[decisions/ADR-0026-documents-read-as-they-open]] | The cited documents open as page pictures, with the passages marked | ACCEPTED |

## Referenced by

[[00-INDEX]] · [[architecture/_MOC]]
