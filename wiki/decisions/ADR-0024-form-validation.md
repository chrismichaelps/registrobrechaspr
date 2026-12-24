---
type: adr
status: ACCEPTED
date: 2026-12-23
tags: [adr, validation, security]
---

# ADR-0024 — Form fields are checked by the Pudu validation library in a Validation layer

## Context

The question form at `/preguntar` and the sealed report form at `/avisar` take input that anyone can write. Before
this decision, the checks were spread out: the question text was cut and cleaned in the handler, the hidden fields
of the memory were read as they came, and the report's shape was checked in the domain module
([[src/Domain/Tip]]). A malformed address could reach the question model with hidden fields the site did not
expect, and a long question was cut silently instead of being refused. The layer rules of the project
([[architecture/_MOC]]) also say that a use case does not validate.

## Decision

A new layer, `Validation/`, sits between `Domain/` and `Services/`. It holds the checks of form input and nothing
else:

- `Validation.Check` runs a validator built from rules, stops at the first broken rule, and gives the code of that rule.
- `Validation.Question` checks the question form: the text, the links it holds, and each hidden field.
- `Validation.Tip` checks the shape of a sealed report.

The checks are written with the Pudu validation library. Services call the layer before they read a form. A broken
form is answered with 422, the form again, and the reason. The database function keeps its own checks as the last
line.

## Rationale

- One place says which input is refused, and why, so a change to a limit is made once.
- A library of rules is smaller and easier to read than hand-written checks, and each rule carries its own code.
- The first broken rule decides the answer, so the person is told the one thing to put right first.
- The hidden fields of an address are checked like the text, because an address is written by anyone.

## Consequences

- A new form field is checked in `Validation/` before any service reads it.
- A rule that is added or changed is tested in `test/Validation/`.
- The layer depends on the library's version. An upgrade of the library is a change to the layer and needs its tests.
- Checks run on the server only. The browser also checks fields, but its check is for the visitor, not for safety.

## Alternatives considered

- **Keep the checks in the handlers and services.** Would spread the limits across files. Rejected.
- **Check only in the database.** Would refuse late, with a generic message, and would not repeat the text in the
  form. Kept as the last line, not as the only one.
- **Trust the browser.** A browser can be bypassed. Rejected.

## Referenced by

[[decisions/_MOC]] · [[architecture/SECURITY]] · [[src/Validation/Check]] · [[src/Validation/Question]] · [[src/Validation/Tip]] · [[CHANGELOG]]
