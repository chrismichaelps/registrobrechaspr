---
type: adr
status: ACCEPTED
date: 2026-12-23
tags: [adr]
---

# ADR-0012 — A trained classifier and answers made of records, not generated text

## Context

The question page at `/preguntar` answers what a visitor asks about the registry. Two designs were
open: a generated-text model that writes each answer, or a small classifier that names what a
question is after and then fills an answer from the records the registry already holds.

About 75 example cases exist. That is far too few to train a text generator. A generator would also
invent facts about real organizations, which this registry must never do. A generator needs a
graphics processor and paid hosting on top of the site.

## Decision

- The question page answers from records only. Every sentence it shows comes from a case, a sanction,
  a statistic, a guide, or a fixed text of the site. Nothing is generated.
- A trained classifier decides what a question is after. It is a softmax regression over hashed
  word features, with 33 intentions. Its weights are whole numbers, stored in a JSON file of about
  189 KB that the server reads when it starts.
- A conversation is made from memory plus trained intentions, and still no generated text. The page
  remembers the organization, the last intention answered, and the filters of the last list. The memory
  travels only in the address and in hidden fields of the form; nothing is stored on the server.
- The classifier runs inside the site's own server, at about 50 milliseconds per answer. It needs no
  extra service and adds no cost.
- Below 45% likelihood the page does not answer. It offers three questions instead.
- A name that is not in the registry is said to be missing; it is never guessed.
- A text with seven or more digits, or with an `@`, is refused before it is read.
- Answers are never cached or stored. The access log keeps only the path.
- The training lives in the separate package `model/`. The site does not depend on it. See
  [[architecture/TRAINING]].

## Rationale

- A classifier can be trained on the few hundred phrases the registry can afford to write.
- A record-based answer cannot state a fact that is not in the registry.
- The cost is a file and a few milliseconds, not a second service.
- A refused or unknown question is cheaper for the visitor than a confident wrong answer.

## Consequences

- A conversation cannot do free writing, give opinions, answer on topics outside the registry, or compare
  two organizations.
- The model is only as good as its phrases. Its exam is in `model/data/examen.tsv` and was
  written by the same hand as the training phrases, so real use may score lower. Real questions,
  given with consent, are the way to improve it.
- The site reads `model/preguntas.json` at start. A new model needs a restart.
- `src/Assistant/` is shared with the package in `model/`, through a link, so both read a question
  the same way. A change there changes training and the site together.
- The question page may read more than one listing to answer one question, so it is an exception to
  the one-round-trip rule in [[architecture/PERFORMANCE]].
- Modules: [[src/Assistant/Words]] · [[src/Assistant/Model]] · [[src/Assistant/Subject]] ·
  [[src/Services/Assistant]] · [[src/Domain/Question]] · [[src/View/Answers]] · [[src/View/Pages/Ask]].

## Grill Log

- Q: Why not a generated answer? A: The registry has too few cases to train one, and a generator
  would invent facts about real organizations.
- Q: Why refuse texts with seven digits or an `@`? A: They look like identity numbers or contact
  details. The page must not store or repeat them.
- Q: Why three questions below 45%? A: A weak guess is shown as a choice, not as an answer.

## Referenced by

[[decisions/_MOC]] · [[architecture/TRAINING]] · [[architecture/SECURITY]] · [[architecture/_MOC]]
