---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, view]
---

# View.Answers

Source: `src/View/Answers.pudu`

The factory of answers. It writes the words of each kind of answer over the records it was given, in plain Spanish.

## Interface

- `type Item = { link: Routes.Link, note: Str }` - a line of a list: a link and what is said beside it.
- `type Fact = { name, text: Str }` - one named part of an explanation.
- `type Reply = { said, facts, items, closing, sources, links, invite, asks }` - an answer ready to be drawn: `said` gives the point first, `facts` the named parts, `closing` what it means.
- `fn make(read: &Question.Reading) -> Reply` - the answer to one reading.
- `fn address(text: Str, memory: &Question.Memory) -> Str` - the address that asks a question again, with its memory.
- `fn asking(text: Str, about: Str) -> Str` - the address of a question about one organization, with no other memory.
- `fn examples(names: Array[Str], about: &Option[Question.Subject]) -> Array[Routes.Link]` - the questions offered as choices.
- Private: `abroad` (states named, with a link to each), `delay` (days from detection to report), `yearly` (breaches per year), and `frequent` (organizations with more than one breach).

## Depends on

- [[src/Constants/Routes]] · [[src/Domain/Manner]] · [[src/View/Manners]] · [[src/View/Plainly]] · [[src/Domain/Advice]] · [[src/Domain/Case]] · [[src/Domain/Certainty]] · [[src/Domain/Filters]] · [[src/Domain/Question]] · [[src/Domain/Registry]] · [[src/Utils/Dates]] · [[src/Utils/Numbers]] · [[src/Utils/Query]] · [[src/View/Glossary]] · [[src/View/Guidance]] · [[src/View/Links]]

## Invariants

- Every sentence names a record, a count, or a fixed text of the site. No sentence is generated.
- An answer says the point first, then the named parts, then what it means.
- Kind `Simply` ("explain it simply") gives the plain summary from [[src/View/Plainly]]. Kind `Scale` ("is that figure large?") compares the figure with the typical size of a breach, using `Question.Reading.sizes`.
- A name that is not in the registry is said to be missing, and links to the nationwide search.
- `Question.Elsewhere` is answered with the state's count in the federal list, its own words, and never with Puerto Rico's cases. Its links go to the state's reports and to the nationwide search.
- A reply lists at most a few records; the rest are reached through the listing link.
- A talk reply (`Talk`) says what [[src/View/Manners]] holds for its kind. With a remembered organization it ends with a way back to it: «Cuando quiera, seguimos con …».
- Suggestions follow only «quién eres» and «qué puedes hacer»; small talk offers no menu.
- Courtesy replies are written in the first person, in «usted».
- Three fixed answers were added with their intentions: `seguir` (how to follow an organization, kept in the browser), `carta` (a written request; it links to the letter section of each case, `#carta`), and `diaspora` (someone who lives outside Puerto Rico). The abroad answer cites Florida Statutes 501.171(4): the organization must notify individuals within 30 days after it determines there was a breach, with some exceptions. It says that the registry holds only Puerto Rico cases.

## Referenced by

[[src/View/Pages/Ask]] · [[src/_MOC]] · [[decisions/ADR-0012-records-not-generated-text]]
