---
type: adr
status: ACCEPTED
date: 2026-12-23
tags: [adr, documents, pdf, sources, operations]
---

# ADR-0026 — The cited documents open as page pictures, with the passages marked

## Context

Eight PDF documents are cited as sources. Until now they could only be opened at their original address. Readers
wanted to see a document inside the assistant, download it, and see what it says that supports the answer.

PUDA trains models; it has no function that reads PDF files. The documents therefore have to be prepared before the
site is deployed.

## Decision

- `scripts/documentos.py` prepares the documents on the owner's computer. `fetch` downloads each document and keeps
  it only if its SHA-256 matches the one in the registry. `read` extracts the sentences with their places on the
  page and makes a picture of each page into `public/assets/documentos/`. Those files are not committed; they are
  deployed with the site. The committed index is `model/documentos.tsv`.
- The page `/documento/:slug?pagina=N` (`/en/document/:slug`) shows the picture of the page with marks over the
  passages the detector found. The detector runs on the server each time a page is opened, and the answer is not
  cached.
- The assistant's dialog can open the same page over the assistant or over any other page, and it reads the
  remaining pages one at a time. Without scripts the page links still work. The page is not indexed by search
  engines.
- The detector sorts each sentence into one of eight matters: `hechos`, `datos`, `respuesta`, `pasos`, `plazo`,
  `dinero`, `contacto`, and `otro` (nothing to point at). A sentence with a likelihood below 0.45 is not pointed at.
  A sentence also takes 0.15 of the words of its neighbours.
- Pages are shown as pictures instead of the browser's PDF frame, because phones do not show that frame well.

## Rationale

- PUDA has no function that reads PDF files, so the extraction is done beforehand on the owner's computer.
- The detector runs when each page is opened and its answer is not cached, so the marks always come from the
  detector as deployed.

## Consequences

- Three letters from mass.gov refuse automatic download, so they are only linked, not shown as pictures.
- A new document needs `python3 scripts/documentos.py fetch` and `read`, then a deploy. The tools needed are
  `pdftotext`, `pdftoppm`, and `cwebp`.
- The detection can miss a passage or mark the wrong one. The page says so.
- The edge runtime holds up to 8 files per request (it was 4). The host now fails loudly when there is no room,
  instead of continuing quietly.
- The detector is described in [[architecture/TRAINING]].

## Alternatives considered

- **The browser's PDF frame.** Phones do not show it well, and it cannot mark passages. Rejected.
- **A corpus of 22,655 sentences for training.** Gave 88 of 106 in the exam, against 93 of 106 for the shipped
  detector. Not used.

## Referenced by

[[decisions/_MOC]] · [[architecture/TRAINING]] · [[architecture/EDGE]] · [[decisions/ADR-0021-edge-worker-deployment]] · [[CHANGELOG]]
