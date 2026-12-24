---
type: adr
status: ACCEPTED
date: 2026-12-23
tags: [adr]
---

# ADR-0017 — One table for the whole country, not one for Florida, and a map drawn in the page

## Context

The federal public portal of health breach reports lists reports for every state, the District of Columbia,
and Puerto Rico. The abroad page compares Florida's rules with Puerto Rico's, so the first idea was a table for
Florida's reports. Every state's reports are loaded now: 8,148 reports of 51 places (all states and the District of Columbia; Puerto
Rico's 32 are left to the registry, and 23 with no state are left out). A visitor who has left Puerto Rico asks about every state, not one.

Puerto Rico's cases live in `app.cases`, and the registry's totals, charts, and statistics are sums over them.
Federal reports must not change those sums.

## Decision

- One pair of tables covers the whole country. `app.usa_states` holds one row per state, DC, and Puerto Rico:
  its code, its address name, its Spanish name, the number of federal reports, the number under investigation,
  and the day the list was read. `app.usa_reports` holds one row per report, with its state, its source, its
  kind of organization, its people, its day, its causes, and whether a business associate and an investigation
  were involved.
- Any state can be loaded later by adding rows. No schema change is needed.
- The tables are apart from `app.cases`, and their figures are never added to Puerto Rico's totals.
- Row level security is on and the tables have no direct access. Three read functions serve the pages (`usa_page`,
  `usa_state`, and `usa_search`, the nationwide search), with 25 reports per page.
- The map is drawn in the page. Its outlines are generated once from public domain shapes into a page component,
  and each state is shaded by its count. Each state links to its reports. A list with the same figures sits
  beside the map. The drawing is hidden from screen readers, and the page works without scripts.
- No map library is used.

## Rationale

- A state is data, not structure. One set of pages, queries, and tests serves every state that is loaded.
- Keeping federal reports apart from cases keeps the registry's totals honest: they still describe Puerto Rico only.
- Drawing the map on the server, with the list beside it, keeps the page working without scripts and sends no
  visitor data to anyone else.
- Generating the outlines once keeps the page free of a runtime dependency.

## Consequences

- The map shows counts. Counts are not adjusted for population. People are counted in every report wherever they
  live, and the state is the one the organization gave.
- The source holds only health information and reports of 500 or more people. Twenty-three reports name no
  state and are not on the map.
- Loading a state means writing rows. The list grows with data, not with code.
- The outlines are a generated file. A change of projection or of shapes means running the generator again.
- Every state is loaded, so every state links to its reports. A state with no reports loaded answers not found.
- Logos sit in their own table, `app.usa_logos`, linked from each report. Only organizations whose own site names
  the logo, or an open catalogue that states its license, are used; doubtful matches, official seals, and wordmarks
  unreadable at 44 pixels are left out, and the page shows initials instead.
- A report with no count of people keeps `people` empty. Six reports repeated in the federal list are kept, told apart by a `copy` column; the table is unique on state, name, date, people, and copy.
- A report with no kind or cause is shown as not stated (`sin-precisar`).

## Alternatives considered

- **A table per state.** Each state would need its own schema change, and every query and page would be repeated.
  Rejected.
- **Mixing federal reports into `app.cases`.** Puerto Rico's totals, charts, and statistics would absorb reports
  from other places, and the sums would no longer be traceable to the registry's own cases. Rejected.
- **A map library.** It adds a runtime dependency and a script, and visitors without scripts would lose the map.
  Rejected.

## Grill Log

- Q: Why not only Florida, since the abroad page compares it? A: The question is the same for every state, and
  the data is the same shape for each.
- Q: Why not count federal reports in the registry? A: The registry's figures are Puerto Rico's own. Mixing them
  would make every total mean something else.

## Referenced by

[[decisions/_MOC]] · [[grammar/database-api]] · [[src/Domain/Country]] · [[src/View/Components/CountryMap]] · [[src/View/Pages/States]] · [[CHANGELOG]]
