---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, domain]
---

# Domain.Manner

Source: `src/Domain/Manner.pudu`

What people say to the assistant itself: who it is, its name, whether it is a person or a robot, how it is made, what it can do, whether it can be trusted, what happens to what is written, greetings, jokes, praise, and language. Such a text is answered without the registry.

## Interface

- `type Kind = Self | Name | Human | Machine | Maker | Able | Reliable | Keeping | Feeling | Joke | Laugh | Praise | Language`.
- `fn of(words: &Array[Str]) -> Option[Kind]` - the kind of what is said, or none when the words ask for something else.
- Private: `FILLING` - words that change nothing of what is said (greetings, «por favor», «pues», «entonces», and similar). They are dropped before the match.
- Private: `SPOKEN` - the phrases of each kind, without accents or signs.

## Depends on

- Nothing inside `src/`.

## Invariants

- The whole sentence must match a phrase after the filler words are dropped. A word left over is a question for the registry: «qué puedes hacer con mis datos» is not `Able`.
- An empty sentence is no manner.
- Questions about data still go to the model ([[src/Services/Assistant]]).

## Referenced by

[[src/Domain/Question]] · [[src/View/Answers]] · [[src/View/Manners]] · [[src/Services/Assistant]] · [[src/_MOC]]
