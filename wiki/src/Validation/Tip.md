---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, validation]
---

# Validation.Tip

Source: `src/Validation/Tip.pudu`

The shape of a report closed in the browser. What the report says cannot be known here, only whether it is well formed.

## Interface

- `fn check(tip: &Tip.Tip) -> Problem.Answer[Tip.Tip]` - the tip when it may be recorded, or `Invalid`.

## Rules

- The sealed text is at most `Limits.TIP_SEALED_MAX` (20000) characters. The size is checked before the letters, so a long text costs nothing.
- The text has three parts joined by dots:
  - the closed key of exactly `Limits.TIP_KEY_LETTERS` (512) letters, digits, `-` or `_`;
  - the starting value of exactly `Limits.TIP_START_LETTERS` (16) of the same letters;
  - the message, whose length is a whole number of blocks of `Limits.TIP_BLOCK_BYTES` (1024) after the `Limits.TIP_MARK_BYTES` (16) mark at its end, so a message that was changed is not padded to a valid size.
- Every part is made only of those letters, and none is empty.

## Depends on

- [[src/Constants/Codes]] · [[src/Constants/Limits]] · [[src/Domain/Problem]] · [[src/Domain/Tip]] · [[src/Validation/Check]]
- Standard library and packages: Std.Text.
- Pudu validation library (rules, rule text checks).

## Invariants

- A text that is not well formed is refused as `Invalid` and never reaches the database.
- The sizes match the database checks.

## Referenced by

[[src/Services/Tips]] · [[decisions/ADR-0015-reports-closed-in-the-browser]] · [[src/_MOC]]
