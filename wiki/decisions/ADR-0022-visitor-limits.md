---
type: adr
status: ACCEPTED
date: 2026-12-23
tags: [adr, security]
---

# ADR-0022 — Crawlers and programs that copy the pages are refused; open data stays open to programs

## Context

The registry is for people, search engines, and link previews. Its data is also published as files. Some
crawlers copy every page to feed models or sell links, and some tools read pages as if they were a person. Each
copy costs processing on the edge host ([[architecture/EDGE]]), and it reproduces records that a person may have
asked about.

## Decision

`edge/visitors.mjs` applies these rules on every page, in the edge host:

- Crawlers that feed models or sell links are refused by name. The same names are written in `robots.txt`.
- Programs that name themselves (for example `curl`, `wget`, `python`, `scrapy`, headless browsers) are refused.
- A visitor whose name says it is a browser is refused unless it sends the headers every browser sends
  (`accept-language` or `sec-fetch-mode`). Search engines and link previews are allowed by their names.
- Rate limits per address, per minute: 150 pages, 60 searches and downloads, 6 reports. They are set in
  `edge/wrangler.jsonc`.
- Open data stays open to programs: the files under `/datos/*.csv`, `/datos/*.json`, the feeds (RSS), and the
  sitemap.
- Automatic visit logs are off (`invocation_logs: false`). An address can hold what a person asked, so the
  platform does not record whole addresses. The program writes its own problem records without what a visitor
  asked.

## Rationale

- The rules refuse copying of whole pages and let the open data be used as files.
- A rate limit bounds the cost of any one address, and an office or school behind one address still gets room.
- Logs that do not hold addresses mean no record of a visitor's questions.

## Consequences

- The rules are not absolute. A scraper that imitates a whole browser, including its headers, passes until it
  reaches the rate limit.
- The network's own bot protection needs a domain of the owner's own. The Workers address cannot use it.
- Each new refused name goes in `CRAWLERS` in `edge/visitors.mjs` and in `robots.txt` (the same list).

## Alternatives considered

- **Logging each visit with its address.** Would keep what people asked for. Rejected.
- **Refusing every program.** Would refuse the open data files too. Rejected; those are for programs.

## Referenced by

[[decisions/_MOC]] · [[architecture/EDGE]] · [[decisions/ADR-0021-edge-worker-deployment]] · [[CHANGELOG]]
