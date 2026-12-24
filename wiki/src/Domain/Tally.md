---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, domain]
---

# Domain.Tally

Source: `src/Domain/Tally.pudu`

Pure counts over the exported cases: breaches by where they began, by how many people they reached, by owner, and organizations with more than one breach. Each count is a plain list, read by [[src/View/Components/Figures]] and the statistics page.

## Interface

- `type Count = { slug, name, cases }` - a group and how many breaches it holds.
- `type Origin` - `Attack`, `Inside`, `Supplier`, `Mistake`, `Theft`, `Unknown`.
- `fn originOf(cause: Str) -> Origin` - the origin of a cause slug. Ransomware, hacking, and phishing are attacks; `interno` is inside; `proveedor` is a supplier; `envio` and `configuracion` are mistakes; `robo` is theft. Any other slug is unknown.
- `fn origins(cases: &Array[Case.Exported]) -> Array[Count]` - breaches by origin, the most first; empty groups are left out.
- `fn sizes(cases: &Array[Case.Exported]) -> Array[Count]` - breaches by people reached: under 5,000; 5,000 to 24,999; 25,000 to 99,999; 100,000 or more; and without a published figure.
- `fn owners(cases: &Array[Case.Exported]) -> Array[Count]` - private and public organizations.
- `fn repeated(cases: &Array[Case.Exported]) -> Array[Count]` - organizations with more than one breach, the most first and then by name. The slug is the organization's slug.

## Depends on

- [[src/Domain/Case]] · [[src/Utils/Callback]]
- Standard library and packages: Std.Option.

## Invariants

- Pure: the same cases give the same counts, and nothing reads the database.
- Each breach is counted once in the origins, the sizes, and the owners.
- The origin groups cover every cause: a cause not listed is unknown, so the groups add up to the number of cases.
- Breaches with no published figure form their own size group and are not added to any range.
- `repeated` counts by organization slug, so two records of one organization count together.

## Referenced by

[[src/View/Components/Figures]] · [[src/View/Pages/Reports]] · [[src/_MOC]]
