---
type: adr
status: ACCEPTED
date: 2026-12-22
tags: [adr]
---

# ADR-0011 — The flag on the banners is cloth

Amends [[decisions/ADR-0010-public-sans-identity]]. Every other part of ADR-0010 stays in force.

## Context

ADR-0010 drew the flag behind each banner as a coarse grid of squares, with squares lost where the
flag was breached. In use the grid read as pixels, not as cloth, and it did not match the smooth
look of the rest of the page. The banner still needs the flag's colours and must still work
without scripts. Motion is decoration, so a reader must be able to stop it.

## Decision

- The flag behind each banner is drawn as cloth. A fragment shader, run by WebGL on a canvas,
  draws red and white bands that move like cloth in the wind, lit from the upper left. The cloth
  fades in from the navy ground on the left of the banner.
- The canvas is drawn by `public/assets/js/site.js` for each element marked `data-flag`. Its
  size follows the banner, and it is repainted when the banner changes size.
- The shader aims for about 30 frames a second. A frame is skipped when less than 32 milliseconds
  have passed since the last one.
- Motion stops when the banner is off-screen, under `prefers-reduced-motion`, and on a device that
  cannot keep up. _Amended 2026-12-23: the reader can no longer stop it (see below)._ A frame gap between 120 milliseconds and one
  second counts as slow; after twelve slow frames the motion stops and the flag stays still.
- _Amended 2026-12-23: the visible button is removed everywhere, at the owner's request ("Detener la
  bandera" and "Mover la bandera"). The flag stays still only when the device asks for reduced motion
  or cannot draw it smoothly. The `quieto` storage key is no longer used._
- Originally, each banner had a visible button: "Detener la bandera" to stop, "Mover la bandera" to
  start again. The choice was kept in the browser's local storage under the key `quieto` (`1` means
  stopped). The server never received it. The button was hidden under reduced motion.
- The shader is a fallback, not a requirement. Without WebGL, or when the shader does not compile
  or link, the banner keeps its plain CSS band. Without scripts the banner is a plain band with no
  canvas and no button.
- The canvas is hidden from assistive technology. If the browser loses the WebGL context, the
  canvas and the button are removed and the plain band remains.
- The words on a banner are never covered by the cloth; the cloth is a background only.

## Rationale

- The shader draws smooth folds and light for each pixel; the grid drew squares.
- A stop button and the reduced-motion rule let a reader keep the page still. The facts are the same either way.
- The choice belongs to one browser, so it stays there, as the follow list does.

## Consequences

- `site.js` and `site.css` grow. Their sizes are in [[architecture/PERFORMANCE]]; both are served
  compressed.
- `ASSET_VERSION` was raised to `11`, so cached copies were replaced. The current value is in [[src/Constants/App]].
- The local storage key `quieto` is the only new storage. Nothing about it is logged.
- A change to the shader must keep the fallback and the reduced-motion rule.
- _Amended 2026-12-23: there is no on-page control to pause the flag. This is a known consequence of
  removing the button: WCAG 2.2 criterion 2.2.2 (Pause, Stop, Hide) asks for one. The page
  [[src/View/Pages/Texts]] (accessibility statement, `/accesibilidad`) states this limitation._

## Corrections to ADR-0010

- "The script draws the flag ... on a coarse canvas grid" is replaced by the cloth described above.
- "Motion stops under reduced motion: the banner is drawn once" now means the cloth is still under
  reduced motion; the counts still show their final figures.
- The banner's parts are described in [[src/View/Components/Parts]].

## Grill Log

- Q: What is shown without WebGL or without scripts? A: The plain CSS band, as in ADR-0010.
- Q: Who decides that motion stops on a slow device? A: The script, by the frame-gap rule in the Decision.

## Referenced by

[[decisions/_MOC]] · [[decisions/ADR-0010-public-sans-identity]] · [[src/View/Components/Parts]] · [[architecture/PERFORMANCE]]
