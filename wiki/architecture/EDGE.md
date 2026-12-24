---
type: architecture
tags: [architecture, deployment]
date: 2026-12-23
---

# Edge deployment

The site also runs on Cloudflare Workers, free plan, at <https://brechas-puerto-rico.chrisperezsantiago1.workers.dev>.
The decision is in [[decisions/ADR-0021-edge-worker-deployment]]; the visitor rules are in
[[decisions/ADR-0022-visitor-limits]].

## Parts

| File | Role |
| --- | --- |
| `src/Edge.pudu` | the site as one program; compiled to WebAssembly |
| `edge/build.sh` | compiles it to `.build/edge.wasm` (needs LLVM 17 `clang` and `wasm-ld`; `EDGE_LEVEL=-O2`) |
| `edge/worker.mjs` | the host: fetches the readings the program lacks, runs it again, keeps pages |
| `edge/program.mjs` | runs the WebAssembly module |
| `edge/readings.mjs` | writes `edge/readings.json`, the readings each kind of page needs |
| `edge/visitors.mjs` | refuses crawlers and programs, and applies the rate limits |
| `edge/wrangler.jsonc` | the Worker's settings; public values only |
| `public/` | static files, served without starting the program (`public/_headers`) |

## Deploy

    EDGE_LEVEL=-O2 bash edge/build.sh
    node edge/readings.mjs
    npx wrangler deploy --config edge/wrangler.jsonc

The digest key is set once by the owner, as a secret of 64 hexadecimal characters:

    npx wrangler secret put REGISTRO_DIGEST_KEY --config edge/wrangler.jsonc

Until the secret is set, the report form answers that it is not available. Other pages are not affected.

`node edge/readings.mjs` reads the settings of `.env`. Run it after `edge/build.sh`.

## Requests

1. A file in `public/` is answered by the platform, without the program.
2. Any other address goes through `worker.mjs`. Refused visitors get a short answer in both languages.
3. A page kept in the cache less than 5 minutes old is given as it is. An older one is given and renewed behind
   it, for up to a day.
4. A page not kept is made by the program. If it lacks readings, the host fetches them (up to six rounds) and
   runs the program again.
5. A database call that fails with a server error is retried once. Answers are held for 60 seconds, up to 200.
   Writes are never repeated or held.

A deploy starts a new cache.

## Readings of questions

- Questions (`/preguntar?q=` and `/en/ask?q=`) have their own entry in `edge/readings.json`, keyed
  `/preguntar?q` and `/en/ask?q`. Every question in a language reads the same four things.
- The host asks for them together, so the program runs once or twice for a question instead of four or five times.
- Exception: a name that is not in the registry asks for one more reading.

## Rollout of a new version

- On 2026-12-23 a version with a larger question model answered 503 to most questions. It went over the
  processing allowance of the free plan. It was rolled back within minutes.
- After the fix the median went from about 220 ms to about 25 to 35 ms.
- From now on a new version is first uploaded and added at 0 % of the traffic. It is measured through the
  version override header with at least 35 questions, twice. Only then is it given 100 %.

## Limits

- Processing: the free plan nominally allows 10 ms per request. A page made for the first time measured about
  5 to 30 ms; a cached page about 1 to 2 ms. The pages answered without errors in tests. Heavy traffic of
  uncached pages could need the paid plan.
- Requests: the free plan allows 100,000 requests a day. Static files are not counted against the program.
- Rate limits per address, per minute: 150 pages, 60 searches and downloads, 6 reports.

## Referenced by

[[architecture/_MOC]] · [[decisions/ADR-0021-edge-worker-deployment]] · [[decisions/ADR-0022-visitor-limits]]
