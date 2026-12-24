---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, app]
---

# App.Messages

Source: `src/App/Messages.pudu`

Every request the application answers, made once as typed kinds and shared by the mediator and the routes.

## Interface

- `type Listing = { filters: Filters.Cases, limit: Int }`.
- `type Asks[Q, R] = Request.Kind[Q, R, Problem.Problem]`.
- `type Kinds` - home, cases, detail, organizations, organization, suggest, everyone, providers, sanctions, threats, statistics, library, exported, sitemap, question, tip, country, state, everywhere.
- The `country` kind answers `Asks[(), Country.Country]`: every state with its count. The `state` kind answers `Asks[Filters.Reports, Country.Detail]`: one page of a state's reports. Both are the registry keys `registry.country` and `registry.state`. The `everywhere` kind answers `Asks[Filters.Reports, Country.Found]`: the reports of any state whose organization name matches the search, key `registry.everywhere`.
- The `everyone` kind answers every organization, the same for everyone; the browser keeps the followed ones.
- The `statistics` kind answers `Asks[(), Registry.Report]`: the statistics with the cases behind them, not the statistics alone.
- `const READ` (`"read"`) and `COMMAND` (`"command"`) - tags.
- `fn kinds() -> Kinds`.

## Depends on

- [[src/Domain/Case]] · [[src/Domain/Filters]] · [[src/Domain/Problem]] · [[src/Domain/Question]] · [[src/Domain/Registry]] · [[src/Services/Tips]]
- Standard library and packages: PuduLangMediator.Request.

## Invariants

- Pages are tagged read and the tip is tagged command.

## Referenced by

[[src/App/Assembly]] · [[src/App/Handlers/Registry]] · [[src/Web/Handlers]] · [[src/_MOC]]
