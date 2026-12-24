---
type: adr
status: ACCEPTED
date: 2026-12-22
tags: [adr]
---

# ADR-0013 — Formal, neutral Spanish for every visible text

## Context

The site is read by residents of Puerto Rico, and also by press, officials, and researchers in other
countries. Some pages mixed everyday regional words with a formal register, so the same site sounded
like several writers. An institutional registry should read like an institutional site. The legal
names used on the island are a different matter: a reader must find the same words that the law and
the complaint process use.

## Decision

- Every visible text is written in neutral Latin American Spanish, in the formal form (usted).
- Regional words are replaced by neutral ones: "seguro médico", not "plan médico"; "computadora
  portátil", not "laptop".
- Legal names that the authorities and the law use stay as they are: DACO, querella, Ley 111-2005.
- The search keeps understanding the island's everyday words. [[src/Domain/Vocabulary]] maps them to
  the registry's words. The rule changes what the site says, not what it accepts.
- The phrases that train the question model follow the same register ([[architecture/TRAINING]]). A
  visitor may still write in any register; the vocabulary and the model read both.

## Rationale

- One voice across the pages makes the registry look like one institution, as ADR-0010 intends.
- The formal register reads the same in every country where the registry is read.
- The search, not the wording of the pages, carries the everyday words, so no visitor is turned away.

## Consequences

- Every new text is checked against this rule when it is written. Wording is reviewed by hand.
- Old changelog entries and older pages keep the words they were written with.
- Legal names are never translated or softened.

## Grill Log

- Q: Why not keep the everyday words on the pages? A: The pages are read by officials and the press,
  who expect one register. The search still finds the everyday words.
- Q: Why keep "querella" and "DACO"? A: They are the names a reader must search for to file a complaint.

## Referenced by

[[decisions/_MOC]] · [[src/Domain/Vocabulary]] · [[src/View/Pages/Texts]] · [[architecture/TRAINING]]
