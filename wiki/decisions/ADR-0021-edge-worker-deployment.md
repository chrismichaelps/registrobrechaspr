---
type: adr
status: ACCEPTED
date: 2026-12-23
tags: [adr, deployment]
---

# ADR-0021 — The site also runs on Cloudflare Workers, as a WebAssembly program with no network

## Context

The site runs as a Pudu process ([[architecture/_MOC]]). A second host is needed that serves the same pages
from the network edge, on Cloudflare's free plan: <https://brechas-puerto-rico.chrisperezsantiago1.workers.dev>.
The Pudu runtime does not run on that host, so the site is compiled for it.

## Decision

- `src/Edge.pudu` is the site as one program. `edge/build.sh` compiles it to WebAssembly (`.build/edge.wasm`),
  with LLVM 17 `clang` and `wasm-ld`, and `EDGE_LEVEL=-O2` by default.
- The program has no network. A reading it does not have is written down, and it answers with the list. The host
  (`edge/worker.mjs`) fetches those readings from the database, then runs the program again. A page needs two or
  three rounds at most.
- `edge/readings.json`, written by `node edge/readings.mjs`, lists the readings each kind of page needs, so one
  round is usually enough.
- Files in `public/` are served as static assets (`public/_headers`) without starting the program.
- A page is kept in the data-centre cache: fresh for 5 minutes, then served while a new one is made behind it,
  for up to a day. A deploy starts a new cache.
- Only pages are kept in the cache, not the whole Worker. Caching the whole Worker would make each static file
  count against the 100,000 free daily requests.

## Rationale

- The program keeps the same handlers, views, and rules as the Pudu process. Only the host changes.
- Readings are asked for in advance, so the program never waits on the network.
- Static files do not start the program, so they do not use its processing time.

## Consequences

- The free plan nominally allows 10 ms of processing per request. Measured: a page made for the first time took
  about 5 to 30 ms; a cached page about 1 to 2 ms. The pages answered without errors in tests. Heavy traffic of
  uncached pages could need the paid plan.
- The report form needs the secret `REGISTRO_DIGEST_KEY`. Until it is set, the form answers that it is not
  available. See [[architecture/EDGE]].
- The host's settings (`edge/wrangler.jsonc`) hold public values only. The digest key is a secret and is not in
  the file.

## Alternatives considered

- **Caching the whole Worker.** Every static file would count as a request against the free daily limit. Rejected.
- **Calling the database from the program.** The program has no network by design; the host carries the calls.
  Rejected.

## Referenced by

[[decisions/_MOC]] · [[architecture/EDGE]] · [[decisions/ADR-0022-visitor-limits]] · [[CHANGELOG]]
