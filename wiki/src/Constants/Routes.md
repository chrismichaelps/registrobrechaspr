---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, constants]
---

# Constants.Routes

Source: `src/Constants/Routes.pudu`

Every address the site answers, as path patterns and fixed paths.

## Interface

- Page paths: `HOME`, `BREACHES`, `INCIDENTS`, `ORGANIZATIONS`, `PROVIDERS`, `SANCTIONS`, `THREATS`, `STATISTICS`, `GUIDES`, `PLAN`, `READER` (`/carta`), `ABROAD` (`/diaspora`), `OFFLINE` (`/sin-conexion`), `DEADLINES`, `TIP`, `COUNTRY` (`/estados-unidos`, the map of the federal reports), `MANIFESTO`, `CRITERIA`, `SOURCES`, `LEGAL`, `DATA`, `RESEARCH`, `GLOSSARY`, `ACCESSIBILITY`.
- State pattern: `STATE` (`/estados-unidos/:slug`) and `STATE_PREFIX` (`/estados-unidos/`), the reports of one state.
- National organization pattern: `SIGNER` (`/estados-unidos/organizacion/:slug`) and `SIGNER_PREFIX`, the federal reports signed with one name, whatever the state.
- Record patterns: `BREACH` (`/brecha/:slug`), `INCIDENT` (`/incidente/:slug`), `ORGANIZATION`, `GUIDE`, with their `*_PREFIX` forms.
- CSV downloads: `DATA_CSV` (`/datos/brechas.csv`), `COUNTRY_CSV` (`/datos/estados-unidos.csv`, the federal reports of the whole country) and `STATE_CSV` (`/estados-unidos/:slug/informes.csv`, the reports of one state).
- Embeddable charts: `EMBEDS` (`/insertar`), `EMBED` (`/insertar/:slug`) and `EMBED_PREFIX`, the charts other sites may show.
- English addresses: `ENGLISH` (`/en`) and `ENGLISH_ASK` (`/en/ask`), with the aliases `/english` and `/ingles`. The other English addresses are the same handlers, paired in `src/View/Links.pudu` (see [[decisions/ADR-0020-spanish-source-translated-by-the-server]]).
- Feeds and crawlers: `DATA_JSON`, `FEED`, `ORGANIZATION_FEED` (`/organizacion/:slug/rss.xml`, the news feed of one organization), `SITEMAP`, `ROBOTS`, `MANIFEST`, `HEALTH`.
- `GUESSED`: pairs of an address people guess (such as `/prensa`, `/ayuda`, `/florida`, `/buscar`, `/multas` (sanctions), `/faq`, `/hospitales`, `/quienes-somos`, `/acerca` and `/acerca-de` for `MANIFESTO`, and `/usa`, `/eeuu`, `/mapa` for `COUNTRY`) and the page that holds it.
- `ASSETS_PREFIX` (`/assets/`), `FAVICON`, and `WORKER` (`/trabajador.js`, the service worker, which must sit at the root).
- `AUTHOR` (`/criterios#responsable`) - the author section of the criteria page, linked from the footer.
- `MANIFESTO` (`/manifiesto`) - "Acerca del registro", the purpose of the site, linked from the footer. `ASSISTANT` (`/manifiesto#asistente`) is its section on how the assistant works.

## Depends on

- Nothing inside `src/`.

## Invariants

- Files under `ASSETS_PREFIX`, the favicon, and the worker are served from the public folder.
- A guessed address answers with a 301 redirect to the page that holds it. `/florida` leads to `/diaspora`.
- `/estados-unidos/puerto-rico` answers with a 301 redirect to `/brechas`; Puerto Rico's cases are the registry itself.
- `/estados-unidos?medida=habitantes` (`Country.BY_POPULATION`) shows the map per 100,000 residents; without it, or with any other value, the map shows the count of reports.
- `/graficas` and `/embed` are guessed addresses that lead to `EMBEDS`.

## Referenced by

[[src/Domain/Vocabulary]] · [[src/Feeds/Crawl]] · [[src/Feeds/Factory]] · [[src/View/Components/Filters]] · [[src/View/Components/Sources]] · [[src/View/Glossary]] · [[src/View/Pages/Abroad]] · [[src/View/Pages/Offline]] · [[src/View/Pages/Reader]] · [[src/View/Pages/Research]] · [[src/View/Layout]] · [[src/View/Letter]] · [[src/View/Links]] · [[src/View/Pages/CaseDetail]] · [[src/View/Pages/Cases]] · [[src/View/Pages/Guides]] · [[src/View/Pages/Home]] · [[src/View/Pages/Organizations]] · [[src/View/Pages/Reports]] · [[src/View/Pages/Texts]] · [[src/View/Pages/Tip]] · [[src/View/Seo]] · [[src/Web/Handlers]] · [[src/Web/Static]] · [[src/Web/Worker]] · [[src/_MOC]]
