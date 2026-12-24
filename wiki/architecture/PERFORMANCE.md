---
type: architecture
tags: [architecture, performance]
date: 2026-12-23
---

# Performance

## Goal

Each public page takes one round trip to the database. Listing queries use indexes and keyset
pagination. Counters and statistics are computed ahead of time, not when a page is requested.

## Rules

- **One round trip per page.** Each page calls one database function ([[grammar/database-api]]).
  The server does not chain queries. The question page is the exception: it reads the statistics, every
  case, and the sanctions to answer one question ([[src/Services/Assistant]]).
- **60-second in-process cache.** An answer is fresh for 60 seconds. When the database cannot be
  reached, the last answer of the past day is shown.
- **Shared answers kept in memory.** Finished pages that are the same for every visitor, and the CSS and
  JavaScript files, are kept by address for 60 seconds, at most 400 of them. A compressed answer and a
  plain answer to the same address are kept apart. Private answers are never kept.
- **One list for everyone.** `/mis-organizaciones/lista` answers every organization in the same way for every
  visitor, so it can be cached. The browser keeps the followed ones.
- **Compression.** An answer is gzip-compressed when the visitor accepts gzip. Memory sits outside the
  compression, so it keeps the compressed form. Browsers may keep a page for 60 seconds.
- **Motion paused when not needed.** The banner's cloth stops when it is off-screen, under reduced motion,
  or on a device that cannot keep up ([[decisions/ADR-0011-cloth-banner]]). The cloth starts only after the
  page has loaded and the browser is idle, over a still picture, so the layout does not move when the
  motion starts.
- **CDN storage for public pages.** Public pages have no session, so a CDN may store them. They
  send `s-maxage` and `stale-while-revalidate`.
- **Keyset pagination.** Lists move forward from the last row seen. They do not use `OFFSET`.
- **Partial indexes that end in the page order.** Each index matches one listing's filter and sort.
- **Counters and statistics precomputed at import.** Pages read stored values.
- **Counts capped at 1,000.**

## Measurement

Measured with 60,000 synthetic rows inside a transaction that is rolled back:

| Measure | Result |
| --- | --- |
| Listing queries, inside the database | 0.06 to 1.8 ms |
| Whole page functions, inside the database | 8 to 29 ms |

These figures exclude the network between the server and the database.

Page quality, measured with an automated page audit (version 12) on a local server, mobile profile:

| Page | Performance before | Performance after |
| --- | --- | --- |
| Home | 73 | 98 to 100 (three runs) |

After the change, the performance score is 100 on brechas, preguntar, a case, an organization,
estadisticas, fuentes, a guide, and organizaciones. Accessibility, best practices, and search
optimization are 100 on all of them. On the desktop profile, four pages score 100.

Lighthouse, measured on 2026-12-23:

| Page | Profile | Performance | Best practices | SEO | Accessibility |
| --- | --- | --- | --- | --- | --- |
| `/` | mobile | 100 | 100 | 100 | 100 |
| `/organizacion/evertec` | mobile | 100 | 100 | 100 | 100 |
| `/` | desktop | 100 | 100 | 100 | 100 |
| `/preguntar` | mobile | 100 | 100 | 100 | |
| `/avisar` | mobile | 100 | 100 | 100 | 100 |
| `/plan` | mobile | 100 | 100 | 100 | 100 |
| `/plazos` | mobile | 100 | 100 | 100 | 100 |

The accessibility score of `/preguntar` was measured again after a fix and is not stated here.

The question classifier takes about 50 milliseconds per answer on the server.

The question page scores 100 for performance on mobile (measured 2026-12-23, see the table above). Pages of a
single answer are kept out of search engines on purpose.

A local load test with 20 simultaneous clients on a developer machine (not a hosted environment) went
from about 58 to about 1,900 home pages per second, with no failed requests.

## Transfer size

Measured bytes, before and after gzip:

| File | Before | After |
| --- | --- | --- |
| Home page | 52,772 | 8,446 |
| /fuentes | 53,282 | 9,910 |
| brechas.json | 66,666 | 12,894 |
| site.css | 50,321 | 11,347 |
| site.js | 37,293 | 11,800 |

## Known limits

- The in-process cache is not shared between server instances.
- A newly imported record can take up to 60 seconds to appear on a page.

## Referenced by

[[architecture/_MOC]] · [[decisions/ADR-0002-registry-schema]]
