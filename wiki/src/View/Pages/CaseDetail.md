---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, view]
---

# View.Pages.CaseDetail

Source: `src/View/Pages/CaseDetail.pudu`

The page of one case. Its banner shows the number of people as a large figure. The cause is explained in one line, and a block offers a WhatsApp share link and a copyable citation. The body opens with what was exposed and the steps to take today, then the narrative, the organization's response, sanctions, the letter, the timeline, the sources, and the history.

## Interface

- `fn render(siteUrl: Str, detail: &Case.Detail) -> Html.Html`.
- `fn follow(slug: Str, name: Str) -> H.Node` - the follow button, shown when scripts run.
- `fn penaltyList(items: &Array[Case.Penalty]) -> H.Node`.
- `fn source(item: &Case.Source) -> H.Node`.
- The fact «De la detección al informe» links to the deadlines counted from the detection day (`Links.deadlinesFrom`). `guidesOf` gives each guide once, for the plan link.
- Private: `toll` (the large count), `exposed`, `steps`, `summary` (the facts aside), and `cite` (the share link and the citation).

## Depends on

- [[src/Constants/Routes]] · [[src/Domain/Advice]] · [[src/Domain/Case]] · [[src/Domain/Certainty]] · [[src/Utils/Dates]] · [[src/Utils/Numbers]] · [[src/View/Components/Cases]] · [[src/View/Components/Icons]] · [[src/View/Components/Parts]] · [[src/View/Components/Sources]] · [[src/View/Glossary]] · [[src/View/Layout]] · [[src/View/Letter]] · [[src/View/Links]] · [[src/View/Seo]]
- Standard library and packages: Std.Html.Build, Std.Html.

## Invariants

- The page carries an article structured-data block.
- The number of people is shown as a large figure only when the case gives one; otherwise the banner has none.
- What was exposed and the steps come before the narrative, one step per kind of data, with no step repeated.
- The cause shows its plain meaning from [[src/View/Glossary]], when the cause has one.
- The copied citation names the case title, the review date, and the address. The copy button is shown only when scripts run.

## Referenced by

[[src/View/Pages/Organizations]] · [[src/View/Pages/Texts]] · [[src/Web/Handlers]] · [[src/_MOC]]
