---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, domain]
---

# Domain.Dialogue

Source: `src/Domain/Dialogue.pudu`

What the conversation offers after each answer, and the words that only make sense after another question.

## Interface

- `type Offer = { next: Str, invite: Str }` - the intention that a «sí» or a «cuéntame más» leads to, and the sentence that offers it.
- `const OF_ONE: Map[Str, Offer]` - offers after an answer about one organization.
- `const OF_ALL: Map[Str, Offer]` - offers after an answer about the whole registry.
- The offers for `carta` (to `que-hacer`), `seguir` (to `que-paso`), and `diaspora` (to `que-hacer`) are in these maps.
- `fn after(name: Str, ofOne: Bool) -> Option[Offer]` - the offer that follows an intention.
- `const JOINING: Array[Str]` - words that join a follow-up to the question before it («y», «pero», «entonces», «de», «en»).
- `const POINTING: Array[Str]` - words that point back («esas», «estos»).
- `const ASKING: Array[Str]` - words that open a new question («qué», «cuándo», «cuántas», «quién», «dónde»).
- `const WORRIED: Array[Str]` - words of worry («miedo», «preocupado», «nervioso», «ansiedad»). They lead to the worry answer, not to a list.
- `fn place(words: &Array[Str]) -> Option[Int]` - the place named in a list: «primera» or «primero» is 0, «segunda» 1, up to «quinta» 4.
- `fn parts(words: &Array[Str]) -> Array[Array[Str]]` - two questions asked in one breath, split at «y» before a question word.
- `fn why(words: &Array[Str], last: Str) -> Option[Str]` - a bare «¿por qué?» after an intention goes on with the intention that explains it (for example «que-paso» goes on with «causa»). Any other text returns nothing. `const REASONS` holds the pairs.
- `fn standing(words: &Array[Str]) -> Option[Standing]` - the place of «ellos» or «ellas», or of «ese» or «esa» before a word for an organization such as «hospital» or «empresa»; it stands for the organization the conversation is about.
- `fn isGreeting(words: &Array[Str]) -> Bool` - true when every word is a greeting («hola», «buenas tardes», «buenos días»); such a question gets the greeting, without reading the cases.

## Depends on

- No imports: the module uses the language's own map and option types only.

## Invariants

- Following offers never loop: an offer leads to an intention that does not offer the first one again.
- A follow-up without memory is not guessed; the page asks for the organization or the question again.
- A place names an item of the list shown before it, never an item outside it.
- «ellos» or «ese hospital» stands for the organization the conversation is about only when the conversation has one and the question names none.
- A bare «¿por qué?» is read as a request for the reason only after an intention that has a pair in `REASONS`; otherwise nothing is guessed.

## Referenced by

[[src/Domain/Question]] · [[src/Services/Assistant]] · [[src/_MOC]]
