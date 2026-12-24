---
type: architecture
tags: [architecture, security]
date: 2026-12-23
---

# Security

## Model

The registry is public and read-only, with one write: a tip sent by a visitor. The attack surface
is limited to named functions.

## Controls

- **Tables sit in unexposed schemas.** They have row level security enabled and no policy. No
  client reads them directly.
- **Only named functions are public.** The server calls the functions listed in
  [[grammar/database-api]]. No other path reaches the data.
- **Publishable key only.** The server holds only the publishable key. It holds no administrative
  key and no database credential in the application.
- **The one public write is a sealed report.** The visitor's browser closes the text with a one-message
  AES-256-GCM key, and closes that key with the mailbox's RSA-OAEP 3072 public key. The form sends only
  `sello` (the sealed text) and the trap field. Form fields have no `name`, so without scripts nothing
  readable can be sent. A report is validated and never published. The limits are 5 reports per hour for
  one digest and 500 per day for the whole site.
- **Sealed report shape.** A report must have the exact sizes of its three parts: a 512-letter closed key, a 16-letter
  starting value, and a message filled to whole blocks with a mark at its end. Anything else is refused as invalid
  ([[src/Validation/Tip]]).
- **Writes come from this site.** A POST must say its origin, which must equal this site's address, and it must carry
  form fields. Any other origin, or none, is refused.
- **Edge limits.** The edge refuses an address longer than 8192 characters with 414. It does not remember the addresses
  of the question page in memory.
- **No readable report is stored.** The database keeps the sealed text and a daily keyed digest. An hourly
  task deletes a report 30 days after it is marked published or dismissed, and in any case 90 days after it
  arrives; digests are deleted after one day. Only the owner's private key opens a report.
  The key is not on the site or in the database. Losing it makes reports unreadable, so its owner must keep
  a copy in `secrets/`, which is never committed. The inbox is `scripts/buzon.mjs`, a program on the owner's
  computer. It opens the reports with the key, serves its page only to that computer at an address that changes
  each time, and never sends the key anywhere. The page shows only four fields, each cut to a fixed length, with
  hidden characters removed. The browser checks the report fields before it seals them.
- **Mail notice without content.** The database emails the owner at most once an hour, and only when a new report
  arrives. The email says how many reports wait and never what they say. Its key and address are secrets of the
  database vault, not of the site.
- **Sender digest.** The address is the last entry of the forwarded header, the one the nearest
  proxy wrote. The digest key changes each day, so one sender cannot be followed from one day to
  the next.
- **Strict content security policy.** The policy forbids inline scripts.
- **Structured data escapes every `<`.** The JSON-LD blocks write each `<` as `\u003c`.
- **Escaped text.** Text from a request or from the database is escaped before it is rendered.
  Untrusted text is never rendered as raw HTML.
- **Question page.** Every question is checked by [[src/Validation/Question]] before anything reads it. The text is at
  most 300 characters and holds no link (`://`, `www.`, `javascript:`, `data:text`). Each hidden field must be well formed:
  a slug, a list of up to six slugs, or a year. Otherwise the answer is 422, the form again, and what was written. Hidden
  characters are removed, and look-alike digits and signs are made plain, before the private-data check. A text with
  seven or more digits, or with an address of mail, is refused before it is read, so an identity number or a contact
  address is never stored or repeated. The question text is not in the page title. Answers are never cached or stored.
  The access log keeps only the path. A conversation's memory lives only in the address and the form; the
  server stores nothing about it ([[decisions/ADR-0012-records-not-generated-text]]). The conversation of the
  assistant dialog, on every page, lives only in the tab's `sessionStorage` ([[decisions/ADR-0014-assistant-over-every-page]]).
- **Answers from records only.** The question page shows only what a record, a count, or a fixed text of the
  site says. It does not generate text.
- **Follow list in browser storage.** Followed organizations stay in the browser's `localStorage` (keys
  `siguiendo`, `siguiendo-visto`, `siguiendo-revisado`). The page also mirrors the list into the Cache API for the
  service worker (`avisos`, entry `/avisos/seguidas`), because a worker cannot read `localStorage`. The browser never
  sends the list: `/mis-organizaciones/lista` answers every organization, the same for everyone, and the script and
  the worker keep the followed ones.
- **Letters are read in the browser.** The script matches the text of a letter against the words in `Domain.Notice`.
  The letter is never sent or stored: its text area has no `name`, and the server renders only the words
  ([[decisions/ADR-0016-letters-and-alerts-in-the-browser]]).
- **Plans stay in the browser.** Ticked steps and the plan list are kept in `localStorage` under `planes`. The
  optional name travels only in the URL fragment, which browsers do not send.
- **Service worker cache.** `/trabajador.js` keeps the guides on the device. It never answers a plan address with a
  query from the cache, because that address holds private choices.
- **Verification file.** The file named by `REGISTRO_GOOGLE_FILE` is served at the root so a search engine
  can confirm the owner. It holds no secret.
- **Private folders.** `supabase/` and `data/` exist, are private, and are gitignored. Their
  contents are not published and not copied into this wiki.

## Out of scope

- Security of the database provider and the network.
- External sources. The registry cites what other bodies publish. It does not verify their files.

## Referenced by

[[architecture/_MOC]] · [[decisions/ADR-0006-private-folders]] · [[decisions/ADR-0014-assistant-over-every-page]] · [[decisions/ADR-0015-reports-closed-in-the-browser]] · [[decisions/ADR-0016-letters-and-alerts-in-the-browser]] · [[src/Web/Worker]]
