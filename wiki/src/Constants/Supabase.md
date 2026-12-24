---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, constants]
---

# Constants.Supabase

Source: `src/Constants/Supabase.pudu`

The names of the database functions the site calls and the connection settings for each call.

## Interface

- Function names: `HOME_PAGE`, `LIST_CASES`, `CASE_DETAIL`, `LIST_ORGANIZATIONS`, `ORGANIZATION_DETAIL`, `EVERY_ORGANIZATION` (`every_organization`), `SUGGEST_ORGANIZATIONS`, `PROVIDERS_PAGE`, `SANCTIONS_PAGE`, `THREATS_PAGE`, `STATISTICS_PAGE`, `SOURCES_PAGE`, `EXPORT_CASES`, `SITEMAP_ENTRIES`, `SUBMIT_TIP`.
- `RPC_PATH` (`rest/v1/rpc/`), `API_KEY_HEADER` (`apikey`), `CLIENT_NAME` (`supabase`).
- `CALL_TIMEOUT_MILLIS` (8000) and `ATTEMPT_TIMEOUT_MILLIS` (4000).

## Depends on

- Nothing inside `src/`.

## Invariants

- A function is called at `RPC_PATH` plus its name, as the file's comment states.

## Referenced by

[[src/Api/Registry]] · [[src/Api/Supabase/Gateway]] · [[src/App/Handlers/Registry]] · [[src/_MOC]]
