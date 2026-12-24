---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, feeds]
---

# Feeds.Crawl

Source: `src/Feeds/Crawl.pudu`

The sitemap, the rules for crawlers, and the manifest a phone reads when the site is kept on its home screen.

## Interface

- `fn sitemap(siteUrl: Str, index: &Registry.Index, country: &Country.Country) -> Str` - XML of fixed pages (including the reader, the abroad, the question, research, glossary, and accessibility pages), guides, cases, and organizations, and every state but Puerto Rico. On 2026-12-22 it listed 128 addresses.
- `fn robots(siteUrl: Str) -> Str` - disallows the suggestion page and the question page's query addresses, and names the sitemap.
- `fn manifest() -> Str` - the name, colours, and icons of the site, with the `?v=` suffix on each icon. The display mode is `minimal-ui`.

## Depends on

- [[src/Constants/App]] · [[src/Constants/Routes]] · [[src/Domain/Country]] · [[src/Domain/Registry]] · [[src/View/Guidance]] · [[src/View/Links]]
- Standard library and packages: Std.Json.

## Invariants

- Case addresses in the sitemap follow the breach or incident prefix.
- Pages kept out of the index say so themselves; `robots` does not block them, so crawlers can read the `noindex` tag.
- The offline page is not in the sitemap.
- The sitemap lists every state but Puerto Rico, whose cases are the registry's own.

## Referenced by

[[src/Web/Handlers]] · [[src/_MOC]]
