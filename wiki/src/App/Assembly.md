---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, app]
---

# App.Assembly

Source: `src/App/Assembly.pudu`

Builds the mediator once over the runtime and holds the application as one value.

## Interface

- `type App = { runtime, mediator, kinds, logs }`.
- `fn assemble(runtime: &Runtime.Runtime, logs: &Logging.Logs) -> Result[App, Str]` - every registration problem reported together.

## Depends on

- [[src/App/Handlers/Registry]] · [[src/App/Logging]] · [[src/App/Messages]] · [[src/App/Pipeline]] · [[src/Services/Runtime]]
- Standard library and packages: PuduLangMediator.Mediator.

## Invariants

- Start-up fails with all registration problems, not the first one.

## Referenced by

[[src/Main]] · [[src/Web/Handlers]] · [[src/Web/Respond]] · [[src/Web/Router]] · [[src/_MOC]]
