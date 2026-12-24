---
type: adr
status: ACCEPTED
date: 2026-12-23
tags: [adr]
---

# ADR-0014 — One assistant conversation, reused on every page

## Context

The question page is at `/preguntar`. A visitor reading a case, an organization, or a list had to leave
the page to ask a question. A conversation needs memory, and the site keeps nothing about its visitors.
The answers must still come from records only ([[decisions/ADR-0012-records-not-generated-text]]).

## Decision

- One conversation, with answers made on the server, is reused on every page. A round link at the bottom
  right opens it in a dialog. The dialog fetches the same `/preguntar` pages; it has no second
  implementation.
- The link works without scripts. Without them it is a plain link to `/preguntar`.
- No external service is used, and no free text is generated.
- The conversation is kept in the tab's `sessionStorage`. It is not kept on the server and is not shared
  between tabs.
- Words appear progressively, unless the visitor asks for reduced motion. On phones the dialog is full screen.
  _Amended 2026-12-23: on phones (widths up to 620 pixels) the dialog rises as a sheet. Its top can be
  pulled down to close it, it keeps to the space the on-screen keyboard leaves (`visualViewport`), and
  its buttons give way when pressed._
- _Amended 2026-12-23: vibration. Where the browser has the Vibration API (Android browsers), the dialog
  vibrates when it opens, when a question is sent, with light ticks while the answer arrives, a longer
  one at the end, when an answer is copied, when an organization is chosen, when the dialog closes, and
  on errors. Where that API is missing but the browser has a switch control (iPhone), an unseen switch
  over the main buttons gives the system's tap feel for real taps only, so there are no ticks while the
  answer arrives. Not verified on physical phones._
- Typing «@» offered organizations from `/sugerencias`. _Amended 2026-12-23: the «@» button and its list were removed from the question box, because the list trapped Enter. An organization typed by hand as «@Evertec» is still understood._

## Rationale

- Reusing the page keeps one set of answers, one code path, and one set of tests.
- `sessionStorage` lets a visitor move between pages within one tab without giving the server anything.
- A plain link keeps the assistant usable when scripts are off.

## Consequences

- The question page itself does not show the round link.
- Closing the tab ends the conversation.
- Every answer in the dialog follows the same rules as the question page, including the refusal of texts with
  seven or more digits or an `@`.
- The script in `public/assets/js/site.js` carries the dialog behaviour. See [[src/View/Pages/Ask]] and
  [[src/View/Layout]].

## Grill Log

- Q: Why not a chat service? A: It would send visitors' questions to another company, and it would
  generate text. Neither is allowed by ADR-0012.
- Q: Why keep the conversation in the tab and not the browser's storage? A: The tab's storage ends with
  the tab, so an old conversation does not stay on a shared computer.

## Referenced by

[[decisions/_MOC]] · [[src/View/Pages/Ask]] · [[src/View/Layout]] · [[architecture/SECURITY]] · [[architecture/TRAINING]]
