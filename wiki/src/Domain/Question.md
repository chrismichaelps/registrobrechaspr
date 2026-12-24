---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, domain]
---

# Domain.Question

Source: `src/Domain/Question.pudu`

What people ask the registry, and what each answer is made from.

## Interface

- `type Subject = { slug, name: Str }` - an organization a question may be about.
- `type Kind` - what a question is after: people, data, when, cause, largest, latest, counted, penalties, meaning, rights, tip, evidence, affected, download, greeting, outside, simply (`Simply`, an explanation in plain words), scale (`Scale`, whether a figure is large), `Received` (a letter that came, for the reader), `Delay` (days from detection to report), `Frequent` (organizations with more than one breach), `Keeper` (who runs the site), and `Yearly(Array[Str])` (breaches per year); `Talk(Manner.Kind)`, what is said to the assistant itself ([[src/Domain/Manner]]); `Following`, `Writing`, and `Abroad` for the three newest intentions; and `Unsure`, `Which`, `Missing`, `Private` for questions that cannot be answered yet.
- `Elsewhere(Array[Country.State])` (a kind) - a question that names one or more states, or the whole country; see [[src/Services/Assistant]]. Puerto Rico is never named.
- `type Intention = { name, kind, general, about: Str }` and `const INTENTIONS: Array[Intention]` - the 33 intentions the model was taught. `aclarar` (kind `Simply`) and `proporcion` (kind `Scale`) were added before the newest three: `seguir` (kind `Following`), `carta` (`Writing`), and `diaspora` (`Abroad`).
- `type Memory = { about: Str, after: Str, filters: Filters.Cases }` - what a conversation remembers: the organization (`sobre`), the last intention answered (`tras`), and the filters of the last list (`ano`, `sector`, `causa`). `const NOTHING` is an empty memory.
- `fn remembered(read: Callback.Transform[Str]) -> Memory` - the memory an address carries; what the site does not know is dropped.
- `fn params(memory: &Memory) -> Array[Query.Param]` - the memory as address parameters; the form repeats them as hidden fields.
- `fn isTrail(written: Str) -> Bool` - true for an empty text, or for up to six well-formed organization slugs separated by the list separator: the list a conversation may remember in `antes`.
- `fn isList(kind: &Kind) -> Bool`, `fn ranked(kind, cases)`, `fn bySize(cases)`, `fn parts(words) -> Array[Array[Str]]` - two questions asked in one breath are split at `y` before a question word.
- `fn place(words)` is in [[src/Domain/Dialogue]].
- `type Asked = { text: Str, memory: Memory }` - a question and what the conversation remembers.
- `type Reading = { text, words, kind, subject, filters, cases, sizes, statistics, sanctions }` - a question understood, with every record its answer is made from. `sizes` holds the number of people in each case that has a published figure, for the scale answer.
- `fn sizes(cases: &Array[Case.Exported]) -> Array[Int]` - those numbers, in the order of the cases.
- `fn intention(name: Str) -> Option[Intention]`.
- `fn evident(words: &Array[Str]) -> Option[Kind]` - the kinds that are recognised from the words alone, without the model (including the new kinds).
- `fn isPrivate(text: Str) -> Bool` - true for a text with seven or more digits, or with an address of mail. An address has something before the `@` (or the words «arroba», «(at)», «[at]»), or a domain after it; «@Evertec» alone names an organization and is not refused. A number that looks like a year is not counted as a telephone part, but a telephone ending like a year is still refused.

## Depends on

- [[src/Domain/Case]] · [[src/Domain/Dialogue]] · [[src/Domain/Filters]] · [[src/Domain/Manner]] · [[src/Domain/Registry]] · [[src/Utils/Callback]] · [[src/Utils/Query]]
- Standard library and packages: Std.Text.

## Invariants

- A private text is refused before it is read; the reading keeps no words from it.
- Every intention has a plain way to ask it, used for the choices the page offers.

## Referenced by

[[src/Services/Assistant]] · [[src/Validation/Question]] · [[src/View/Answers]] · [[src/View/Plainly]] · [[src/View/Pages/Ask]] · [[src/_MOC]] · [[decisions/ADR-0012-records-not-generated-text]]
