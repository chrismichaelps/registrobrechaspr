---
type: moc
tags: [moc]
aliases: [Index, Home]
date: 2026-12-23
---

# Brechas Puerto Rico

A public registry, written in Spanish, of personal-data breaches and cyber incidents that affect
organizations in Puerto Rico. The server is written in Pudu and renders every page on the server.
The database is PostgreSQL behind an HTTPS function API.

## Maps of content

- [[architecture/_MOC]] — layers, dependency direction, request flow, performance, security, languages.
- [[architecture/EDGE]] — the Cloudflare Workers copy of the site: build, deploy, cache, visitor limits.
- [[architecture/TRAINING]] — training the question model in `model/` (44 intentions, 3,641 phrases, follow-up questions).
- [[grammar/_MOC]] — the Pudu language and the database function contract.
- [[domain/_MOC]] — cases, organizations, evidence, risk.
- [[decisions/_MOC]] — architecture decision records, through ADR-0023; the assistant's conversation memory is [[decisions/ADR-0023-conversation-memory]].
- [[src/_MOC]] — one page per source file under `src/`, grouped by layer. New since 2026-12-23: the reading panel [[src/View/Components/Adjustments]] (`/accesibilidad`, opened from every page; [[decisions/ADR-0018-accessibility-panel]]); [[src/Domain/Country]], [[src/View/Components/CountryMap]], and [[src/View/Pages/States]] (`/estados-unidos`, the federal reports of every state, with a map); [[src/Domain/Deadline]] and [[src/View/Pages/Deadlines]] (`/plazos`), [[src/Domain/Manner]] and [[src/View/Manners]] (replies about the assistant), [[src/View/Pages/Plan]] (`/plan`), and [[src/View/Pages/Organizations]] (followed organizations in the browser, the header bell).
- [[seams/_MOC]] — the database API, public sources, the browser.
- [[handoffs/_MOC]] — work in flight.
- [[CHANGELOG]] — the ledger of logic changes.

## Private folders

The folders `supabase/` and `data/` are private and listed in `.gitignore`. The first holds the
database definition. The second holds registry data, evidence, exports, and backups. This wiki says
that they exist and are private. It does not copy their SQL or records.

The folder `model/` is a separate package that trains the question model. The site does not depend on it.

## Referenced by

(root)
