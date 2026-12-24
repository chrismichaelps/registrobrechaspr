---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, view]
---

# View.Pages.Ask

Source: `src/View/Pages/Ask.pudu`

The question page at `/preguntar`: questions to the registry, one turn after another.

## Interface

- `fn opening(siteUrl: Str, about: &Option[Question.Subject]) -> Html.Html` - the page before any question. With an organization (`?sobre=<slug>`) the questions are about it; the page also shows welcome suggestions to start from.
- The question box is limited to `Limits.QUESTION_MAX` (300 characters). A longer text, a text with a link, or a form with a hidden field not well formed is not answered: `refused` shows the same form again, with the reason above it and what was written in the box ([[src/Validation/Question]]). The server reads up to `Limits.QUESTION_READ` (2000) characters.
- `fn answered(siteUrl: Str, readings: &Array[Question.Reading]) -> Html.Html` - the page after a question, with one turn per reading.
- `fn refused(siteUrl: Str, trouble: &Asking.Trouble) -> Html.Html` - the page of a question that was not read: an empty conversation, the form with `Trouble.said` above it and `Trouble.text` in the box.
- The form carries the memory as hidden fields, so the next question is read in its context.
- The floating assistant: a round link at the bottom right of every page except this one (see [[src/View/Layout]]). The script in `public/assets/js/site.js` opens it in a `<dialog>` and fetches the same pages of this route. It shows the question at once, waiting dots, then the words of the answer appearing one by one (no motion under reduced motion). An answer can be copied, and a new conversation can be started. The conversation is kept in `sessionStorage`, for this tab only. Without scripts the link opens this page. On phones (up to 620 pixels wide) the dialog rises as a sheet that can be pulled down to close, keeps above the on-screen keyboard, and vibrates on supporting browsers ([[decisions/ADR-0014-assistant-over-every-page]]).

## Depends on

- [[src/Constants/Limits]] · [[src/Constants/Routes]] · [[src/Domain/Question]] · [[src/Validation/Question]] · [[src/View/Answers]] · [[src/View/Layout]] · [[src/View/Components/Parts]] · [[src/View/Layout]] · [[src/View/Seo]]

## Invariants

- The question and its memory are kept in the address (`q`, `sobre`, `tras`, `ano`, `sector`, `causa`), so a reload or a shared link shows the same answer.
- Nothing is stored on the server; the memory exists only in the address and the form.
- The dialog's conversation exists only in the tab's `sessionStorage`; closing the tab ends it ([[decisions/ADR-0014-assistant-over-every-page]]).
- The page is not kept in memory or in any store.
- The question is not in the page title. Every question has the same title, so a shared link cannot choose what the site is called.
- A refused question is answered with status 422 and is never cached.
- The page links to the map of the federal reports at `/estados-unidos`.
- The question box has no «@» button and no list; an organization typed by hand as «@Evertec» is still understood.
- In the dialog the last question rises to the top with its answer below. `.assistant-body` is the positioned, size-contained part that scrolls; the window does not scroll away when labels are hidden.
- A resumed conversation opens at its last question. A conversation saved by an earlier asset version is not resumed.

## Referenced by

[[src/Validation/Question]] · [[src/Web/Handlers]] · [[src/_MOC]] · [[decisions/ADR-0014-assistant-over-every-page]]
