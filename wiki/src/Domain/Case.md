---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, domain]
---

# Domain.Case

Source: `src/Domain/Case.pudu`

Breaches and incidents as the registry publishes them: the card a listing shows, the full detail, the sources, and the shapes of the open data files.

## Interface

- Records: `DataType`, `Card`, `Party`, `Source`, `Document`, `Moment`, `Change`, `Penalty`, `Story`, `Detail`, `Choice`, `Choices`, `Page`, `Exported`.
- `const BREACH` (`brecha`) and `INCIDENT` (`incidente`) - the two record names.
- `fn isBreach(card: &Card) -> Bool`.
- `fn riskName(risk: Int) -> Str` - `Muy alto` to `Bajo`, or `Por determinar` for 0.
- `fn waited(card: &Card, detectedOn: &Option[Str]) -> Option[Int]` - the days from detection to the report, or none when either date is missing.

## Depends on

- [[src/Domain/Shapes]]
- Standard library and packages: Std.Json.

## Invariants

- A breach and an incident are separate records and are never added together (ADR-0003).
- A source may carry an archived copy (`archive`) and, when it is a file, a `Document`: format, bytes, pages when known, and the SHA-256 fingerprint of the file as it was read.
- Risk 0 means the risk is not determined yet.

## Referenced by

[[src/App/Messages]] · [[src/Domain/Registry]] · [[src/Feeds/Factory]] · [[src/Services/Registry]] · [[src/View/Components/Cases]] · [[src/View/Components/Filters]] · [[src/View/Components/Parts]] · [[src/View/Components/Sources]] · [[src/View/Letter]] · [[src/View/Links]] · [[src/View/Pages/CaseDetail]] · [[src/View/Pages/Cases]] · [[src/View/Pages/Home]] · [[src/View/Pages/Organizations]] · [[src/View/Pages/Reports]] · [[src/View/Pages/Texts]] · [[src/View/Seo]] · [[src/Web/Handlers]] · [[src/_MOC]]
