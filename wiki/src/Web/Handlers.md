---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, web]
---

# Web.Handlers

Source: `src/Web/Handlers.pudu`

Every page and document of the site: each route, the asks that answer it, and the tip and follow handlers.

## Interface

- `fn ask[Q, R](app: &Assembly.App, kind: &Messages.Asks[Q, R], message: Q) -> Problem.Answer[R]`.
- `fn routes(app: &Assembly.App) -> Array[Route.Route]` - every route of the site.
- `fn sender(forwarded: &Str) -> Str` - the last entry of a forwarded address list, trimmed.
- Private: `refused` - the page of a question that was not read.
- Private: `ownership` - the verification file named by `REGISTRO_GOOGLE_FILE`, served at the root when it is set.
- Private: `elsewhere` - the cards of the other kind of record that a listing with no result may show.
- Private: `plan` (`/plan`), `deadlines` (`/plazos`), and `organizationFeed` (`/organizacion/:slug/rss.xml`).
- The roles of its functions (`Answering`, `Showing`, `PageOf`, `StillPage`) are named in [[src/Web/Contracts]].

## Depends on

- [[src/App/Assembly]] · [[src/App/Messages]] · [[src/App/Pipeline]] · [[src/Constants/Http]] · [[src/Constants/Limits]] · [[src/Constants/Routes]] · [[src/Domain/Case]] · [[src/Domain/Deadline]] · [[src/Domain/Filters]] · [[src/Domain/Problem]] · [[src/Domain/Registry]] · [[src/Domain/Tip]] · [[src/Domain/Vocabulary]] · [[src/Feeds/Crawl]] · [[src/Feeds/Factory]] · [[src/Services/Tips]] · [[src/Utils/Callback]] · [[src/Validation/Question]] · [[src/View/Components/Organizations]] · [[src/View/Guidance]] · [[src/View/Links]] · [[src/View/Pages/CaseDetail]] · [[src/View/Pages/Cases]] · [[src/View/Pages/Deadlines]] · [[src/View/Pages/Plan]] · [[src/View/Pages/Guides]] · [[src/View/Pages/Home]] · [[src/View/Pages/Organizations]] · [[src/View/Pages/Reports]] · [[src/View/Pages/Research]] · [[src/View/Pages/Texts]] · [[src/View/Pages/Tip]] · [[src/Web/Respond]]
- [[src/Services/Assistant]] · [[src/View/Answers]] · [[src/View/Pages/Ask]] · [[src/Web/Contracts]]
- Standard library and packages: Std.Html.Build, Std.Html, Std.Http, Std.Http.Server.Route, Std.Option, Std.Result, Std.Text, Std.Time, PuduLangMediator.Mediator.

## Invariants

- A malformed slug is missing without asking the database.
- A case reached under the wrong address is moved with a 301 to its own.
- A tip must send its origin, which must equal this site's address, and it must carry form fields. Any other origin, or none, is refused.
- A question whose form is not well formed (see [[src/Validation/Question]]) is answered with 422, the form again, and what was written. Nothing of a broken address is kept, and nothing is read from it.
- The sender of a tip is the last entry of `x-forwarded-for`; earlier entries are not used.
- The server never receives the followed list. `/mis-organizaciones/lista` answers every organization, the same for everyone, and is cacheable.
- A search's everyday words are read as registry words before the listing is asked.
- A listing that finds nothing, or only similar names, is searched again among the other kind of record; only exact matches from there are shown.
- A guessed address (`GUESSED` in [[src/Constants/Routes]]) answers with a 301 to the page that holds it.
- `/preguntar` answers a question from records only. A question the model is not sure of gets three choices, not an answer.
- The site serves `robots.txt`, `sitemap.xml`, `site.webmanifest`, and the verification file. Each address answers a HEAD request as its GET.
- A tip is accepted only as a sealed text in `sello`; the trap field is `pagina`.
- `/plazos` with a day, and `/plan` with a choice, are answered uncached; the empty pages are cacheable. A plan's ticks never reach the server.

## Referenced by

[[src/Web/Router]] · [[src/_MOC]]
