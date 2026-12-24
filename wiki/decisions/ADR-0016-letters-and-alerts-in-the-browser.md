---
type: adr
status: ACCEPTED
date: 2026-12-23
tags: [adr]
---

# ADR-0016 — Letters are read, plans kept and alerts raised in the browser

## Context

A visitor may hold a letter about a breach, a list of data to protect, and an organization to follow.
The site keeps no account for visitors, sends no email, and holds no private data. Each of these tasks
involves text the server should not read: the letter, the choices made for a plan, and the names of the
organizations followed.

## Decision

- The letter is read in the browser. The server renders the words that the clues, alarms, offers and advice
  sentences of `Domain.Notice` are matched by, into `data-words` attributes. The script matches them and shows
  what the letter says. The letter is never sent.
- Plans and followed organizations are kept in the browser's `localStorage`.
- A service worker runs a periodic background sync (tag `casos`) that checks the followed organizations once a
  day at most. The followed list is mirrored in the Cache API, because a worker cannot read `localStorage`. The
  worker asks for the list of every organization, so the server never learns who is followed.

## Rationale

- What a visitor types about their situation is not readable by the server or the database.
- Matching words needs no account, no email, and no third-party service.
- The browser, not the server, decides when background work runs.

## Consequences

- The reader finds words; it does not understand them. A letter that says something in other words may be
  missed, and the page says so.
- Periodic sync works only in Chrome and Edge, once the site is installed, and the browser decides when it runs.
- An iPhone would need server push to be alerted. Push is not built.
- Clearing the browser's data loses the plans and the followed list.

## Grill Log

- Q: Why not analyse the letter on the server? A: The text would reach the server.
- Q: Why not send alerts by email? A: The site keeps no visitor address.

## Referenced by

[[decisions/_MOC]] · [[architecture/SECURITY]] · [[src/Domain/Notice]] · [[src/View/Pages/Reader]] · [[src/View/Pages/Plan]] · [[src/View/Pages/Organizations]] · [[src/Web/Worker]]
