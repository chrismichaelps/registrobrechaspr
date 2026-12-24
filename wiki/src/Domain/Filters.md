---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, domain]
---

# Domain.Filters

Source: `src/Domain/Filters.pudu`

What a visitor asked a listing for. Filters live in the address: the query string is read here, and the address is made here.

## Interface

- `type Cases` - record, query, year, risk, sector, cause, repeated, after.
- `type Organizations` - search, area, repeating, cursor.
- `fn slug(value: Str) -> Str` - the text when it is a well-formed slug, otherwise empty.
- `fn search(value: Str) -> Str` - spaces collapsed and bounded.
- `fn cases(record: Str, read: Callback.Transform[Str]) -> Cases` and `fn organizations(read: Callback.Transform[Str]) -> Organizations`.
- `fn params(asked: &Cases) -> Array[Query.Param]` - the one list from which the links, the chips, the titles, the canonical address, and the sharing text of a listing are made.
- `fn directoryParams(asked: &Organizations) -> Array[Query.Param]` - the same, for the directory.
- `fn address(path: Str, chosen: &Array[Query.Param], after: Str) -> Str` - a listing's address, starting after a cursor.
- `type Reports` - state, query, year, page: which federal reports of a state are asked for, and which page of them.
- `fn reports(state: Str, read: Callback.Transform[Str]) -> Reports` and `fn reportParams(asked: &Reports) -> Array[Query.Param]` - the search and the year, for the links and the chips of a state's page.
- `fn everywhere(read: Callback.Transform[Str]) -> Reports` - the nationwide search: the words of the query and the page, with no state and no year.
- `fn number(value: &Str) -> Option[Int]`.

## Depends on

- [[src/Constants/Limits]] · [[src/Utils/Callback]] · [[src/Utils/Query]]
- Standard library and packages: Std.Option, Std.Text.

## Invariants

- A value the listing does not know is dropped.
- Years are 2000 to 2100 and risk is 0 to 4; anything outside is dropped.
- A cursor is at most 40 characters.
- A report year is 2009 to 2100. The page of a state's reports is at most `Limits.REPORT_PAGES`.
- A listing with a filter or a cursor is not indexed: its page is `noindex` and names its own address as canonical ([[src/View/Seo]]).

## Referenced by

[[src/Api/Registry]] · [[src/App/Handlers/Registry]] · [[src/App/Messages]] · [[src/Domain/Question]] · [[src/Services/Assistant]] · [[src/View/Components/Filters]] · [[src/View/Pages/Cases]] · [[src/View/Pages/Organizations]] · [[src/Web/Handlers]] · [[src/_MOC]]
