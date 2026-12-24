---
type: adr
status: ACCEPTED
date: 2026-12-22
tags: [adr]
---

# ADR-0001 — Function API over HTTPS

## Context

The server runs as a short-lived function. The database is reached over the internet. Queries
composed inside the server multiply round trips and make plans hard to review.

## Decision

All SQL lives in database functions. A gateway in the server calls them over HTTPS with
`pudu-lang-httpclient`. Each function returns a fixed shape and uses stable error codes.

## Rationale

- TLS end to end.
- The server holds no administrative database credential.
- Authorization sits beside the data, so a server defect cannot widen access.
- Each page is one round trip ([[architecture/PERFORMANCE]]).

## Alternatives

- Direct driver without TLS: rejected. Data and passwords would travel in clear text.
- Table access through a generic API: rejected. Rules would spread across policies and queries
  composed in the server.

## Consequences

A schema change is a function change, reviewed with its plan. The contract is in
[[grammar/database-api]].

## Referenced by

[[decisions/_MOC]] · [[seams/DatabaseApi]]
