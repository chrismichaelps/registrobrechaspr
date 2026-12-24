---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, services]
---

# Services.Assistant

Source: `src/Services/Assistant.pudu`

Reads a question with the trained model and joins it to the records that answer it. It returns a reading; it never writes text.

## Interface

- `fn answer(runtime: &Runtime.Runtime, asked: &Question.Asked) -> Problem.Answer[Array[Question.Reading]]` - the readings of one question: one, or two when the question asks two things.

## Depends on

- [[src/Api/Registry]] · [[src/Assistant/Model]] · [[src/Assistant/Subject]] · [[src/Assistant/Words]] · [[src/Constants/Supabase]] · [[src/Domain/Case]] · [[src/Domain/Filters]] · [[src/Domain/Problem]] · [[src/Domain/Dialogue]] · [[src/Domain/Manner]] · [[src/Domain/Question]] · [[src/Domain/Registry]] · [[src/Domain/Vocabulary]] · [[src/Services/Registry]] · [[src/Services/Runtime]]
- Standard library and packages: Std.Option, Std.Result.

## Invariants

- A question that is private is answered without reading any record.
- A follow-up («sí», «cuéntame más», «¿es grave?», «la segunda», «¿y en 2019?») is read with the memory it arrives with, not on its own.
- A question with two parts is answered as two readings, in order.
- A question with no words is answered with the greeting, without reading the cases.
- What is said to the assistant itself («quién eres», «cómo estás», «cuéntame un chiste») is recognised by [[src/Domain/Manner]] before the model is asked. That turn reads no cases and does not change the conversation's memory.
- A bare «¿por qué?» after an intention is read with that intention's reason ([[src/Domain/Dialogue]]).
- Below the likelihood in [[src/Assistant/Model]] the kind is not settled; the page offers choices.
- A name that is not in the registry is reported as missing, never replaced with a guess.
- A question that names a state, or the whole country, becomes `Question.Elsewhere(states)`, unless it asks about an organization or keeps its kind (steps, a letter, a tip, following, worry, meaning, greetings, thanks, complaints, the assistant itself). A law question about a state becomes `Question.Abroad`. Such a question is never answered with Puerto Rico's cases.
- The answer reads the statistics, every case, and the sanctions, so it takes more than one round trip.

## Referenced by

[[src/Web/Handlers]] · [[src/_MOC]] · [[decisions/ADR-0012-records-not-generated-text]]
