---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, app]
---

# App.Logging

Source: `src/App/Logging.pudu`

The structured loggers: one event per request, and the mediator's own events.

## Interface

- `type Logs = { requests, messages: Logger.Logger }`.
- `fn logs(settings: &Settings.Settings) -> Logs`.
- `fn quiet() -> Logs` - loggers that write nothing, for tests.

## Depends on

- [[src/Config/Settings]] · [[src/Constants/App]]
- Standard library and packages: PuduLangLog.Configuration, PuduLangLog.Formatting.Compact, PuduLangLog, PuduLangLog.Logger, PuduLangLog.Sinks.Console, PuduLangLog.Value.

## Invariants

- The mediator writes only warnings and worse unless the level is verbose or debug.

## Referenced by

[[src/App/Assembly]] · [[src/Main]] · [[src/_MOC]]
