---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, domain]
---

# Domain.Notice

Source: `src/Domain/Notice.pudu`

The words by which a letter about a breach says what happened: the data it names, what a genuine letter does not ask for, what it offers for free, and the sentences that only give advice. Nothing here reads a letter; the reader matches these words.

## Interface

- `type Clue = { name, guide, words: Array[Str] }` - something a letter may say, the words that say it, and the guide that helps with it.
- `const DATA: Array[Clue]` - the data a letter may name: Social Security number, identification, bank or card, password or PIN, medical information, date of birth, contact details.
- `const ALARMS: Array[Clue]` - what a genuine letter does not ask for: payment by gift card, cryptocurrency or transfer, a payment, a reply with passwords or codes, a threat or a deadline of hours.
- `const OFFERS: Array[Str]` - the words of free credit monitoring or identity protection.
- `const ADVICE: Array[Str]` - sentences that give advice or ask for data to enroll. What they name was not necessarily exposed.
- `const DENIALS: Array[Str]` - words that deny what comes after them, such as «no», «ni», and «not».

## Depends on

- Nothing inside `src/`.

## Invariants

- Words are written as they are compared: lower case, without accents or punctuation.
- Data and alarms are in Spanish and English.
- A word found means the letter mentions it. Nothing more is inferred.

## Referenced by

[[src/View/Pages/Reader]] · [[src/_MOC]]
