---
type: adr
status: ACCEPTED
date: 2026-12-23
tags: [adr]
---

# ADR-0018 — An own reading panel, drawn by the server and applied before the page is drawn

## Context

The header offered one aid: «Texto más grande», which cycled the text size and was kept in `localStorage`. People
read the site in many ways. Some need larger or spaced text, some a quieter colour, a reading guide, no motion, or
larger targets. A visitor with a need should not have to install or trust another tool to get them.

Third-party overlays are a common answer. They load code from outside the site, and that code runs with access to
the page. Such an overlay would see what people read, and it changes the page after it is drawn; it does not fix
the page itself.

## Decision

- The site has its own panel of choices, `View.Components.Adjustments`. The panel is drawn by the server once, on
  `/accesibilidad`. On every other page a round link at the lower right opens the same panel as a window over the
  page (see the revision below). It replaces «Texto más grande».
- The choices are kept in the browser under `localStorage` key `ajustes`. The script `public/assets/js/ajustes.js`
  is a small blocking script in the head. It sets the choices as `data-*` attributes on `<html>` before the page is
  drawn, so the first paint already has them.
- Nothing is sent to the server. The choices are not logged, stored, or linked to a visitor.
- Without scripts, the link goes to `/accesibilidad`, where the panel is hidden and the page's text says that the options need JavaScript. The choices are not listed and the panel does not work without scripts.

## Rationale

- Applying the choices before the page is drawn avoids a flash of the wrong size or colour.
- Drawing the panel on the server keeps its text in the same place as the rest of the site.
- Code that runs on the site's own address and sends nothing away means no visitor's reading is shared.
- The site is fixed at its source, so the choices change how the page is shown and not what is said.

## Consequences

- The site carries one more script in the head and one more page of text. The script is small and blocking by
  design, and the offline worker keeps it.
- The panel is an aid and not a certificate. The statement on `/accesibilidad` says that it does not replace a
  well-built site or a person's own tools, and no certification is claimed.
- Each new choice is a row in `GROUPS` and a data attribute the stylesheet reads. A manual check, not part of the
  test suites, covered 16 representative pages in the light, dark and soft colour modes, at the widths 320, 375, and 1280 pixels.
- `ASSET_VERSION` is raised with each change to the panel's files, so cached copies are replaced.

## Alternatives considered

- **A third-party overlay.** It loads code from outside the site, which would run on every page and see what people
  read. It changes the page after it is drawn and does not fix the page. Rejected.
- **Keeping only «Texto más grande».** One size control leaves the other needs unanswered. Rejected.
- **A modal dialog for the panel.** First rejected, because a modal hides the content being adjusted. Reversed on
  2026-12-23 at the owner's request; see the revision below.

## Revision (2026-12-23)

At the owner's request the panel is a window, not a drawer beside the page. The decision above is changed as follows:

- The panel opens as a `<dialog>` shown modal, centred. At 620 px wide or less it is a sheet from the bottom. It closes with «Cerrar», Escape, or a press outside it, and focus returns to the button that opened it.
- The header no longer has «Escuchar» or «Accesibilidad». One round fixed link, `.adjust-open`, sits at the lower right above the assistant button. Without scripts it is a link to `/accesibilidad#opciones`.
- «Escuchar la página», «Restablecer todo», and a link to the statement (`declaracion`) are inside the panel. Profiles and on/off settings look like switches.
- The rejection of a modal in Alternatives no longer stands. The choices, their storage, and the statement are unchanged.

## Grill Log

- Q: Why not let each visitor's own tools handle it? A: Many visitors do not have them, and the site should work
  for them without installing anything.
- Q: Why apply the choices before drawing? A: A late change shows the wrong size or colour for a moment and can
  move the page.

## Referenced by

[[decisions/_MOC]] · [[src/View/Components/Adjustments]] · [[src/View/Layout]] · [[src/View/Pages/Texts]] · [[CHANGELOG]]
