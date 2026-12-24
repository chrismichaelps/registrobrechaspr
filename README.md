# Brechas Puerto Rico

A public registry of personal-data breaches and cyber incidents that affect organizations in
Puerto Rico. It is written in Spanish. The server is written in Pudu and renders every page on the
server. The data is kept in PostgreSQL and read through an HTTPS function API.

This is an independent registry of public sources. It is not an official agency site and does not
speak for any government body.

The site exists because breaches of personal data are often reported late, in scattered notices, or not at
all, and people in Puerto Rico rarely know what to do when their data is exposed. The registry gathers these
cases in one place, with the source of each, so a person can check whether an organization they use was
affected, learn their rights and the deadlines that apply, and find the guides to protect themselves. It is
also a record for researchers and reporters. The purpose and principles are on `/manifiesto` (English
`/en/purpose`).

The assistant on `/preguntar` is a small question model built from scratch in Pudu, not an external service.
Its code and training data sit in `model/`: it reads a question, matches it to one of 44 intentions learned
from a set of example phrases, and then searches the registry for the answer. It never writes free text and
asks back when unsure. How it works is explained at `/manifiesto#asistente`.

## Requirements

- Pudu 0.1.5 (`language = ">=0.1.3 <0.2.0"` in `pudu.toml`).

## Setup

1. Copy `.env.example` to `.env` and fill in the values.
2. Install the locked packages with `pudu install`.

## Run

    pudu run src/Main.pudu

The site listens on http://localhost:8090 by default.

## Checks

    pudu check src/Main.pudu
    pudu fmt --check src test
    pudu test test

## Layout

`src/` is organized in layers. A module imports only from its own layer or from a layer below it.

- `Constants/` - fixed values: paths, limits, codes, cache policies.
- `Utils/` - pure helpers for text, dates, numbers, and function types.
- `Domain/` - the records and rules of the registry.
- `Validation/` - checks of form fields before a service reads them, between `Domain/` and `Services/`.
- `Config/` - settings read from `.env` and the environment, then validated.
- `Api/` - HTTPS client for the database functions.
- `Services/` - use cases: pages, catalogs, tip intake, questions.
- `Assistant/` - the words of a question and the trained classifier that reads it (sits with `Utils/`).
- `App/` - messages, pipeline, handlers, and wiring.
- `View/` - pure rendering of values to HTML, including the question page.
- `Feeds/` - open data files, news feed, sitemap.
- `Web/` - router, responses, static files, access log.
- `Main.pudu` - process start.

`test/` holds the test suites. They use invented records and a stubbed database.

## Languages

Every page is written once, in Spanish. The English version is the same pages: the server translates the
finished page before it is written (`src/View/Telling.pudu`), with the catalogue `locale/en.tsv`
(read by `src/Locale/Catalogue.pudu`). Each line of the catalogue is a Spanish text, a tab, and its English
text; `{}` stands for a number and `{*}` for any text. The English addresses are `/en`, with the aliases
`/english` and `/ingles`, and they pair with the Spanish ones in `src/View/Links.pudu`. Texts written by the
database come in English through the database function `in_language`.

A text with no catalogue entry stays in Spanish. The tests in `test/Locale` check the catalogue, and
`test/Web/EnglishTest.pudu` checks that no English page leaves Spanish text. Adding a language is a new `.tsv`
file and its address names. See [wiki/decisions/ADR-0020-spanish-source-translated-by-the-server.md](wiki/decisions/ADR-0020-spanish-source-translated-by-the-server.md).

A question in English asked at `/preguntar` goes to `/en/ask`, and a question in Spanish goes back.

## National data

`/estados-unidos` shows the federal health breach reports of every state. A CSV download holds every
federal report (`/datos/estados-unidos.csv`), and each state has its own (`/estados-unidos/:slug/informes.csv`). Add `?medida=habitantes` to
see reports per 100,000 residents. Each national organization has a page at
`/estados-unidos/organizacion/:slug`.

## Charts for other sites

`/insertar` is a gallery of charts that other sites may copy. The charts are `/insertar/por-ano`,
`/insertar/personas`, `/insertar/causas`, `/insertar/mapa`, and `/insertar/estados`. Only these pages may be
framed by other sites. The rules are in `src/View/Embeds.pudu`, and the script is
`public/assets/js/graficas.js`.

## Federal list

`scripts/federal.py check` downloads the federal list and compares it with the registry. It changes nothing.
`scripts/federal.py publish` loads what is new. Run `publish` only after a person has approved the result of
`check`. No schedule is set.

## Letters

A letter's date that the letter reader finds is carried to the deadline calculator.

## Question model

The question page at `/preguntar` uses a classifier trained in the separate package `model/`. The
site reads `model/preguntas.json` at start. To train it, edit `model/data/entrenamiento.tsv`, then follow
[wiki/architecture/TRAINING.md](wiki/architecture/TRAINING.md). A joint-embedding training method was tried
and not adopted; see [wiki/decisions/ADR-0019-joint-embedding-training.md](wiki/decisions/ADR-0019-joint-embedding-training.md).

## Pictures and icons

`scripts/brand.py` and `scripts/pictures.html` draw the icons, the flag, and the five share pictures
(1200 by 630 JPEG, each under 80 KB) into `public/assets/brand/`. Every asset address carries `?v=`; raise
`ASSET_VERSION` in `src/Constants/App.pudu` when those files change.

`python3 scripts/documentos.py fetch` and `python3 scripts/documentos.py read` prepare the cited documents (needs pdftotext, pdftoppm and cwebp).

## Search Console

1. Publish the site on a public https domain.
2. Set `REGISTRO_SITE_URL` in `.env` to that address.
3. Add the property in Search Console.
4. Set `REGISTRO_GOOGLE_FILE` to the name of the verification file it gives. The site serves that file.
5. Submit `/sitemap.xml`.

The site also serves `robots.txt`, `site.webmanifest`, and structured data, including the breadcrumb.

## Reports

Reports sent at `/avisar` are sealed in the visitor's browser with the public key in `REGISTRO_REPORT_KEY`
(required). The private key is not on the site or in the database. Its owner must keep a copy in
`secrets/buzon.pem`: without it, reports cannot be read. See
[wiki/decisions/ADR-0015-reports-closed-in-the-browser.md](wiki/decisions/ADR-0015-reports-closed-in-the-browser.md).

The owner reads the reports with the inbox program, on this computer:

    node scripts/buzon.mjs

The program reads the sealed reports through `scripts/database.sh`, opens them with `secrets/buzon.pem`, and
serves a page only to this computer, at an address that changes each time. The private key never leaves the
program. Each report is marked published, dismissed, or missing information, and a mark can be changed back.
Marking a report as published does not add a case to the registry: that is still done by hand, after checking a
public source.

Reports are deleted 30 days after they are marked published or dismissed, and in any case 90 days after they
arrive. The visitor digest is deleted after one day.

### Mail notice

Once an hour at most, the database sends the owner an email saying how many reports wait. It never says what
they contain, and it is sent only when a new report arrives. It needs two secrets in the database vault:

- `aviso_clave`: the key of the mail service.
- `aviso_correo`: the address that receives the notice.

Without them no email is sent, and the inbox says so. A notice that the mail service refuses is sent again the
next hour.

## Private folders

The folders `supabase/` and `data/` hold the database definition, registry data, evidence, exports,
and backups. The folder `secrets/` holds the owner's private key for reports. All of them are listed in
`.gitignore` and are never committed or published.

## Edge deployment

The site also runs on Cloudflare Workers, free plan. `src/Edge.pudu` is compiled to WebAssembly by
`edge/build.sh` (LLVM 17 `clang` and `wasm-ld`), and `edge/worker.mjs` supplies the database readings. Static
files in `public/` are served without starting the program. Pages are kept in the cache for 5 minutes and
renewed behind, for up to a day.

    EDGE_LEVEL=-O2 bash edge/build.sh
    node edge/readings.mjs
    npx wrangler deploy --config edge/wrangler.jsonc
    npx wrangler secret put REGISTRO_DIGEST_KEY --config edge/wrangler.jsonc

The digest key is a secret of 64 hexadecimal characters. Until it is set, the report form answers that it is
not available. The free plan allows 10 ms per request; uncached pages could need the paid plan under heavy
traffic. See [wiki/architecture/EDGE.md](wiki/architecture/EDGE.md) and
[wiki/decisions/ADR-0021-edge-worker-deployment.md](wiki/decisions/ADR-0021-edge-worker-deployment.md).

## Visitor limits

`edge/visitors.mjs` refuses crawlers by name (listed in `robots.txt` too), programs that name themselves, and
browsers that lack the headers every browser sends. Search engines and link previews pass. Each address has a
limit per minute: 150 pages, 60 searches and downloads, 6 reports. Open data files (`/datos/*.csv`,
`/datos/*.json`), RSS, and the sitemap stay open to programs. These limits are not absolute, and automatic visit
logs are off because an address may hold what a person asked. See
[wiki/decisions/ADR-0022-visitor-limits.md](wiki/decisions/ADR-0022-visitor-limits.md).

## Documentation

The project wiki starts at [wiki/00-INDEX.md](wiki/00-INDEX.md). It covers architecture, the
grammar, the database function contract, the domain, decisions, and a page for each source file.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) before you open a pull request. Pull requests target the `dev` branch.
Corrections and new breaches go through the form at `/avisar`, not through issues. The community standards are in
[CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Security

Report a vulnerability privately, as described in [SECURITY.md](SECURITY.md). The security model of the site is in
[wiki/architecture/SECURITY.md](wiki/architecture/SECURITY.md).

## License

The source code is licensed under the Apache License, Version 2.0 ([LICENSE](LICENSE)). [NOTICE](NOTICE) lists
what that license does not cover: the name and brand, the logos of the organizations, and the records of the
registry.
