---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, services]
---

# Services.Tips

Source: `src/Services/Tips.pudu`

Checks that a report is sealed and records it without storing who sent it.

## Interface

- `type Sending = { tip, address: Str, now: Int }`.
- `fn digest(runtime, address: Str, now: Int) -> Str` - keyed hash of the address for one day.
- `fn submit(runtime, sending: &Sending) -> Problem.Answer[()]`.

## Depends on

- [[src/Api/Registry]] · [[src/Domain/Problem]] · [[src/Domain/Tip]] · [[src/Services/Runtime]] · [[src/Validation/Tip]]
- Standard library and packages: Std.Bytes, Std.Crypto.

## Invariants

- A text that is not sealed is refused as `Invalid` by [[src/Validation/Tip]] and never reaches the database.
- A filled trap field returns success and sends nothing.
- The address is stored only as a keyed digest; the raw address is not passed on.
- The digest changes each day. It serves only the limits, not identification.

## Referenced by

[[src/App/Handlers/Registry]] · [[src/App/Messages]] · [[src/Web/Handlers]] · [[src/_MOC]]
