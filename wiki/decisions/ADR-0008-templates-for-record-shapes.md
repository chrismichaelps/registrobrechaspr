---
type: adr
status: ACCEPTED
date: 2026-12-22
tags: [adr]
---

# ADR-0008 — Templates for record shapes

## Context

Several pages return a page of items, a severity count, or a result that is either a value or a
problem. The same field lists were typed again in each record, and a change to a shared field had to
be made in every copy.

## Decision

`Domain.Shapes` defines two templates: `Listed[T]` (one page of items, the total, and the next
cursor) and `Severities[N]` (a count for each of critical, high, medium, low). `Domain.Problem`
defines the template `Answer[R]` for a value or a `Problem`. A record reuses a shape with `extends`:
`Case.Page` and `Registry.Directory` extend `Listed`; `Registry.Period` extends `Severities` with
optional counts; `Registry.Month` extends `Severities` with counts; `Registry.Sanction` extends
`Case.Penalty`; `Registry.CaseEntry` extends `Registry.Entry`; `Case.Detail`, `Case.Exported` extend
`Case.Story`.

## Rationale

- One definition of a page of items and of a severity count.
- A record states only what it adds.

## Consequences

Seen with compiler 0.1.5:

- A template whose body names a type from another module cannot be applied to a function's own type
  parameters. So `App.Messages.Asks` and `Web.Handlers.PageOf` are generic type aliases, not
  templates applied in place. See [[src/App/Messages]] and [[src/Web/Handlers]].
- A closure created inside a generic function loses that function's trait implementation. The failure
  text is "selected type has no ::Std.Json.Decode::decode". So `App.Handlers.Registry` writes each
  reading at a concrete call site, and [[src/Services/Registry]] decodes at the call. See
  [[src/App/Handlers/Registry]].

## Grill Log

- Q: Why not one generic page type? A: The pages carry different fields; a shared template keeps the
  common part and lets each record add its own.
- Q: Why are two aliases not templates? A: The compiler rejects a template whose body names another
  module's type when applied to the function's own parameters.

## Referenced by

[[decisions/_MOC]] · [[src/Domain/Shapes]] · [[src/Domain/Problem]] · [[architecture/_MOC]]
