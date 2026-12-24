---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, constants]
---

# Constants.Http

Source: `src/Constants/Http.pudu`

Media types, cache policies, the failure-reason header, and the security headers every response carries.

## Interface

- `const HTML`, `JSON`, `XML`, `RSS`, `CSV`, `TEXT: Str` - media types with UTF-8 charset.
- `const CACHE_NONE`, `CACHE_PAGE`, `CACHE_REFERENCE: Str` - cache policies for request-bound, shared pages, and machine documents.
- `const REASON_HEADER: Str` - header that carries a failure reason to the access log.
- `const CONTENT_SECURITY_POLICY: Str` - the policy text.
- `const SECURITY_HEADERS: Array[(Str, Str)]` - the headers added to each response.

## Depends on

- Nothing inside `src/`.

## Invariants

- Answers that depend on the request are never stored (`CACHE_NONE`).
- Pages are the same for every visitor (`CACHE_PAGE`).
- The policy allows no inline script or style; scripts come only from the same origin.

## Referenced by

[[src/Feeds/Factory]] · [[src/Web/Handlers]] · [[src/Web/Respond]] · [[src/Web/Static]] · [[src/_MOC]]
