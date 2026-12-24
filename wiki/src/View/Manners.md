---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, view]
---

# View.Manners

Source: `src/View/Manners.pudu`

The replies to what is said to the assistant itself ([[src/Domain/Manner]]). They speak in the first person and use «usted».

## Interface

- `type Told = { said: Array[Str], links: Array[Routes.Link] }` - the lines said, and the pages where the claim can be checked.
- `fn of(kind: &Manner.Kind) -> Told` - the reply for each kind.

## Depends on

- [[src/Constants/App]] · [[src/Constants/Routes]] · [[src/Domain/Manner]]

## Invariants

- Each kind has a reply; none is generated.
- The assistant says it is a program, not a person. It does not claim to be a general assistant, and it does not claim to be from the Government.
- The maker is named by the author constant ([[src/Constants/App]]) and linked to the page that says who is behind the registry.
- The privacy reply says the registry does not keep the questions and the conversation stays in the tab. It asks the visitor not to type identifiers.
- Replies are in Spanish. The language reply says so in Spanish and English.

## Referenced by

[[src/View/Answers]] · [[src/_MOC]]
