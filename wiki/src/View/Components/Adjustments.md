---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, view]
---

# View.Components.Adjustments

Source: `src/View/Components/Adjustments.pudu`

The reading panel: the choices a visitor makes about how the site is shown, and the panel that offers them. The panel is drawn by the server once, on `/accesibilidad`, and opened from every other page. The choices are kept in the browser and applied before the page is drawn by `public/assets/js/ajustes.js`.

## Interface

- `type Choice {value: Str, label: Str}`.
- `type Setting {name: Str, title: Str, note: Str, choices: Array[Choice]}` - one choice a visitor can make. A setting with one choice is drawn as a checkbox; with more, as radio buttons. The empty value is the site as drawn.
- `type Group {title: Str, settings: Array[Setting]}`.
- `type Profile {icon: Str, title: Str, note: Str, chosen: Array[Str]}` - a named set of choices that a visitor can apply at once.
- `const ANCHOR: Str` - `"opciones"`, the anchor of the panel on `/accesibilidad`.
- `const STATEMENT: Str` - `"declaracion"`, the anchor of the statement on `/accesibilidad`.
- `const GROUPS: Array[Group]` - the twelve settings: size, letter, spacing, weight, color, links, guide, voice, pictures, motion, targets, and pointer.
- `const PROFILES: Array[Profile]` - the six profiles.
- `fn panel() -> H.Node` - the panel as drawn on `/accesibilidad`, and as the window the script opens over every other page.

## Depends on

- Nothing inside `src/`.
- Standard library and packages: Std.Html.Build, Std.Option.

## Invariants

- The choices are the twelve settings in `GROUPS`:
  - Text size up to 175 %.
  - Letter and word spacing use the values of WCAG 1.4.12 for letters and words.
  - Colour modes: light contrast, dark contrast, soft, and no colour. The map keeps its own colours. Print keeps the site's colours.
  - Reading guide: a rule or a band that follows the pointer, a finger, or the keyboard.
  - Voice speed for «Escuchar».
  - Motion off stops the flag, the animations, and vibration.
- On a page other than `/accesibilidad` the panel is a window: a `<dialog>` shown modal, centred, and a sheet from the bottom at 620 px or less. It closes with «Cerrar», Escape, or a press outside it, and focus returns to the button that opened it. The window is made once and kept in the page.
- Profiles and on/off settings are drawn as switches; the other settings are lists of choices. «Escuchar la página», «Restablecer todo», and the link to the statement are in the panel.
- The button that opens the panel is a round fixed link at the lower right, above the assistant button (`.adjust-open`).
- Without scripts the button is a plain link to `/accesibilidad#opciones`. There the panel is hidden and the page's text says that the options need JavaScript; the choices are not listed and the panel does not work without scripts.
- The choices live in `localStorage` under the key `ajustes` and are set as `data-*` attributes on `<html>` before the page is drawn. The script runs again on an `ajustes` event, on a change in another tab, and when a page is restored from the browser's cache. Nothing is sent to the server.
- The panel is an extra aid. It does not replace a well-built site or a person's own tools, and no certification is claimed. The statement on `/accesibilidad` says so.
- Checked by hand before each release, not by the test suites: 16 representative pages in the light, dark and soft colour modes with text contrast at least 4.5:1, and no sideways scroll at 320, 375, and 1280 pixels with every size, spacing, and target option.
- The offline worker keeps `/accesibilidad` and `ajustes.js` (see [[src/Web/Worker]]).

## Referenced by

[[src/View/Layout]] · [[src/View/Pages/Texts]] · [[decisions/ADR-0018-accessibility-panel]] · [[src/_MOC]]
