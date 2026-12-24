---
type: adr
status: ACCEPTED
date: 2026-12-23
tags: [adr, reports, security, operations]
---

# ADR-0025 — The owner reads reports with a local program, and is told by mail from the database

## Context

Reports sent at `/avisar` are sealed in the visitor's browser ([[decisions/ADR-0015-reports-closed-in-the-browser]]),
so only the owner's private key can open them. Until now the owner copied the sealed column from the database console and pasted it into a page opened on the
owner's computer. Nothing recorded which reports had been reviewed. Nobody was told when a report arrived, so the
owner had to remember to look, and the stored reports were kept for a fixed 30 days whatever their state.

## Decision

- The owner reads reports with a program on the owner's own computer, `scripts/buzon.mjs`. It reads the sealed
  reports through `scripts/database.sh`, opens them with the private key in `secrets/`, and serves its page
  (`scripts/buzon.html`) only to that computer, at an address that changes each time. The key never leaves the
  program. The site has no administrator page.
- Each report is settled as published, dismissed, or missing information. Settling is reversible. Settling as
  published does not add a case to the registry; that is still done by hand after a public source is checked.
- The database sends the owner a mail at most once an hour, and only when a new report arrived. The mail says how
  many reports wait and never what they say. Its key and address are secrets of the database vault
  (`aviso_clave`, `aviso_correo`). Without them no mail is sent, and the inbox says so.
- A report is deleted 30 days after it is settled as published or dismissed, and in any case 90 days after it
  arrives. Its limits are `TIP_DAYS` and `TIP_DAYS_MAX` in [[src/Constants/Limits]].
- `scripts/database.sh` always prints JSON, so the program and `scripts/federal.py` read the same output.

## Rationale

- A report is read only where the key is. A site page, even a protected one, would be one more way in from the
  internet, and a password could be guessed or leaked. A program that answers only the local address has no
  such entry point.
- The mail notice tells the owner that work waits without copying the content into a second place. It is
  written by the database, which already holds the reports, so no site code sends it.
- Keeping a settled report 30 days and an unsettled one up to 90 days means a report nobody has looked at is not
  deleted as soon as the settled ones. The 90-day cap keeps the total bounded.

## Consequences

- The owner must keep `secrets/buzon.pem` and must run the program from the project folder. Losing the key makes
  reports unreadable, as before.
- The mail depends on the mail service. A refused notice is sent again the next hour, and the inbox shows the
  last result.
- Applied 2026-12-23.
- The database holds the notice's state and the mail service key, so its vault must be kept as private as the
  database itself.

## Alternatives considered

- **An administrator page on the public site, behind a password.** Puts a login on the public address, and a
  weak password would expose every report. Rejected.
- **Reading the sealed column by hand in the database console.** Works, but takes several steps for each review and
  leaves no record of what was settled. Replaced.
- **A mail with the report text.** Copies the content into the mailbox, which is outside the registry's control.
  Rejected; the mail says only how many wait.
- **Deleting every report after 30 days.** Would remove a report nobody has read. Rejected in favour of the 90-day cap.

## Referenced by

[[decisions/_MOC]] · [[architecture/SECURITY]] · [[decisions/ADR-0015-reports-closed-in-the-browser]] · [[grammar/database-api]] · [[src/Constants/Limits]] · [[CHANGELOG]]
