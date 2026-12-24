---
type: grammar
tags: [grammar, api]
date: 2026-12-23
---

# Database API

The server calls named database functions over HTTPS. Each function serves one page query and
returns a value that the server decodes into a page type. This page describes the contract, not the SQL.

## Functions

| Function | Answers |
| --- | --- |
| `home_page` | home page: recent cases and headline figures |
| `list_cases` | paginated case list with filters |
| `case_detail` | one case with its sources and organizations |
| `list_organizations` | paginated organization list |
| `organization_detail` | one organization with its cases |
| `every_organization` | every organization, the same for everyone; cacheable (the browser keeps the followed ones) |
| `suggest_organizations` | organization names matching a search text |
| `providers_page` | providers named in events |
| `sanctions_page` | sanctions published by the consumer agency |
| `threats_page` | threats and federal advisories |
| `statistics_page` | precomputed statistics |
| `sources_page` | public sources used and their scope |
| `export_cases` | case export for the given filters |
| `sitemap_entries` | addresses for the sitemap |
| `submit_tip` | receives a sealed report and the visitor's daily digest |
| `usa_page` | the federal reports of the whole country: every state with its count, and the day the list was read |
| `usa_search` | a page of the federal reports of every state whose organization name matches a search text (a trigram index), each with its state and logo |
| `usa_state` | one page of a state's federal reports, with a search, a year filter, the totals they sum to, and the logo of each report (`logo`, or none when the page shows initials) |

## Answers and errors

- A function returns a fixed shape. If the shape changes, the server rejects the answer.
- An error carries a stable code in `message`. The code does not change between versions.
- An error uses one of three HTTP statuses:
  - `404`: the resource does not exist.
  - `422`: a parameter or tip is invalid. `usa_state` uses it for an impossible filter (`invalid_input`).
- `usa_state` answers `404` (`not_found`) for a state whose reports are not loaded.
  - `429`: the tip limit is exceeded (5 an hour per visitor, 500 a day in all).

## Tips

- `submit_tip` takes `p_sealed` (the closed text) and `p_visitor` (the daily keyed digest of the address).
  It never takes a readable text or the address.
- The database keeps only the sealed text and the digest. An hourly database task deletes a report 30 days
  after it is settled (published or dismissed), and at most 90 days after it arrives; digests are deleted after
  one day. The owner settles reports with `private.settle_tip`, and the inbox reads them with `private.tip_inbox`.
  Applied 2026-12-23. See [[decisions/ADR-0025-owner-inbox]].
- The sealing is described in [[decisions/ADR-0015-reports-closed-in-the-browser]].

## Rules

- Functions are the only path to the data. No page queries tables.
- Search parameters are validated before they reach a function.
- The federal report tables (`app.usa_states`, `app.usa_reports`) are apart from the registry's cases and are never counted in Puerto Rico's totals. They have row level security on and no direct access; only the three read functions (`usa_page`, `usa_state`, and `usa_search`) reach them. Any state can be loaded as rows, with no change of shape ([[decisions/ADR-0017-country-table-and-map]]).
- A report's logo is kept in `app.usa_logos` (the path of the image, the page or website it was read from, and its license). `app.usa_reports.logo_id` points to it, and the index `usa_reports_logo` serves the lookup. The table has no direct access either; `usa_state` and `usa_search` read it.
- A change of shape or name is a contract change. It is recorded in [[CHANGELOG]].

## Referenced by

[[grammar/_MOC]] · [[seams/DatabaseApi]] · [[decisions/ADR-0001-function-api]] · [[decisions/ADR-0017-country-table-and-map]]
