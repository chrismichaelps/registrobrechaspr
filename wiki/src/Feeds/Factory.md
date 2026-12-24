---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, feeds]
---

# Feeds.Factory

Source: `src/Feeds/Factory.pudu`

The registry in the format each kind of reader asks for: CSV, JSON, or the news feed.

## Interface

- `type Kind = Table | Document | News`.
- `type Feed = { contentType, fileName, body: Str }`.
- `fn make(kind: &Kind, siteUrl: Str, cases: &Array[Case.Exported]) -> Feed`.
- `fn cell(value: Str) -> Str` - guards a spreadsheet cell against formulas.
- `fn ofOrganization(siteUrl: Str, slug: Str, name: Str, cases: &Array[Case.Exported]) -> Feed` - the news feed of one organization, served at `/organizacion/:slug/rss.xml`. Its title is the organization's name and the site's.

## Depends on

- [[src/Constants/App]] · [[src/Constants/Http]] · [[src/Constants/Routes]] · [[src/Domain/Case]] · [[src/Utils/Dates]] · [[src/View/Links]]
- Standard library and packages: Std.Csv, Std.Json, Std.Option.

## Invariants

- The CSV starts with a byte-order mark so spreadsheets read the accents.
- A cell beginning with `=`, `+`, `-`, `@` or a tab is prefixed with an apostrophe.
- The news feed is written in the order given; the handler selects breaches.
- The organization feed carries only that organization's breaches and incidents, the newest first.

## Referenced by

[[src/Web/Handlers]] · [[src/_MOC]]
