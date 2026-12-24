---
type: adr
status: ACCEPTED
date: 2026-12-23
tags: [adr]
---

# ADR-0015 — Reports are closed in the visitor's browser

## Context

The form at `/avisar` takes reports of possible breaches. A report can name a person, a contact address,
or a document. The server and the database should not be able to read a report, and a database
administrator should not see one either. The site keeps no account for visitors.

## Decision

- The browser seals each report. A one-message AES-256-GCM key closes the padded JSON text. The mailbox's
  RSA-OAEP 3072 public key (`REGISTRO_REPORT_KEY`, required) closes that key. The result is sent as `sello`:
  three base64url parts joined by dots. The logic is in `public/assets/js/site.js` (`#informar`).
- The form fields have no `name`. Without scripts nothing can be sent in readable form.
- `Domain.Tip` is `Tip{sealed, trap}` with `isSealed`. `Services.Tips.submit` refuses anything else.
- `Problem.Invalid` carries no field errors. The browser checks the fields.
- The database stores only the sealed text and a daily keyed digest of the address, used for limits
  (5 an hour per visitor, 500 a day in all). An hourly database task deletes reports 30 days after they are
  settled and at most 90 days after they arrive; digests after one day.
- Reports are read with the inbox program `scripts/buzon.mjs`, which takes the private key file in `secrets/` and
  the sealed texts, opens them on that computer, and serves its page only to that computer. See
  [[decisions/ADR-0025-owner-inbox]].
- The private key is not on the site or in the database.

## Rationale

- A report is unreadable to the server and to anyone with database access.
- Sealing in the browser needs no account, no third-party service, and no shared secret on the server.
- The mailbox owner alone can read reports, on a machine of their choice.

## Consequences

- The form needs scripts. Without them a report cannot be sent in readable form.
- A lost private key cannot be recovered, and the reports it sealed become unreadable. Its owner must keep a copy.
- Limits act on the digest, not the address, so the server cannot see who sent a report.
- The follow list is no longer sent to the server (see `GET /mis-organizaciones/lista`, `every_organization`).

## Grill Log

- Q: Why not encrypt on the server? A: The server would hold the text before it was sealed, and the
  database would see it in the request.
- Q: Why not store reports and delete them later? A: A readable copy would exist for the time it is kept.

## Referenced by

[[decisions/_MOC]] · [[grammar/database-api]] · [[architecture/SECURITY]] · [[src/Domain/Tip]] · [[src/Services/Tips]] · [[src/View/Pages/Tip]]
