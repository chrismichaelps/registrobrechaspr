---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, constants]
---

# Constants.Limits

Source: `src/Constants/Limits.pudu`

Sizes, counts, and time windows: page sizes, query and slug lengths, export bounds, tip field lengths, cache windows, and the memory bound.

## Interface

- `PAGE_SIZE` (25) and `ORGANIZATION_PAGE_SIZE` (48) - cases and organizations per page.
- `QUERY_MAX` (120), `SLUG_MAX` (120), `BODY_BYTES_MAX` (65536).
- `EXPORT_PAGE` (500) and `EXPORT_PAGES` (40) - read bounds for the open data files.
- `FEED_SIZE` (50) - entries of the news feed.
- `QUESTION_MAX` (300) - characters of a question the form accepts; a longer one is refused. `QUESTION_READ` (2000) - characters of a question that are read at all.
- `TIP_SEALED_MAX` (20000) - characters of a sealed report at most. `TIP_KEY_LETTERS` (512), `TIP_START_LETTERS` (16), `TIP_BLOCK_BYTES` (1024), and `TIP_MARK_BYTES` (16) - the shape of a sealed report, checked by [[src/Validation/Tip]].
- `TIP_ORGANIZATION_MIN/MAX`, `TIP_URL_MAX`, `TIP_DETAIL_MIN/MAX`, `TIP_CONTACT_MAX` - field lengths the form holds.
- `TIP_DAYS` (30) - days a report is kept after it is marked published or dismissed. `TIP_DAYS_MAX` (90) - the most days it is kept since it arrived, whatever its mark. The database task that deletes reports uses the same two numbers.
- `FRESH_MILLIS` (60000), `STALE_MILLIS` (86400000), `REMEMBERED_MAX` (400) - answer memory windows and size.
- `REPORT_PAGES` (1000) - the highest page of a state's federal reports; a page asks for 25 reports at a time.

## Depends on

- Nothing inside `src/`.

## Invariants

- The sealed lengths match the database checks, according to the file's own comment.

## Referenced by

[[src/Api/Registry]] · [[src/Domain/Filters]] · [[src/Main]] · [[src/Services/Registry]] · [[src/Services/Tips]] · [[src/View/Components/Filters]] · [[src/Validation/Check]] · [[src/Validation/Question]] · [[src/Validation/Tip]] · [[src/View/Pages/Tip]] · [[src/Web/Handlers]] · [[src/_MOC]]
