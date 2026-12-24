---
type: adr
status: AMENDED
date: 2026-12-22
tags: [adr]
---

# ADR-0010 — Visual identity with Public Sans

Supersedes [[decisions/ADR-0009-visual-identity]].

Amended by [[decisions/ADR-0011-cloth-banner]]: the flag behind the banners is cloth drawn by a shader, not a grid of squares. The decisions below are kept as they were made; the notes marked Amended give their current form.

## Context

ADR-0009 used the blue and red of the United States flag, a serif face for headings, and a
fingerprint mark. In use the look felt generic, and the fingerprint mark was not legible at small
sizes. The registry still covers Puerto Rico, a territory of the United States. The page must look
like part of that place without claiming to be an official body. Colour and icons must not be the
only way a reader learns a risk level.

## Decision

- One typeface: Public Sans, a face made by the U.S. government for its sites. Source Serif is
  removed. The file is `public/assets/fonts/public-sans.woff2`, with its licence beside it.
- A flat palette: navy `#0b2545`, blue `#1a4fa3`, and red `#c8102e`, with white. The theme colour
  is `#0b2545` ([[src/Constants/App]]).
- Full-width bands. Every page opens on a banner. The script draws the flag behind the banner on a
  coarse canvas grid; the stripes lose squares where the flag is breached. _Amended: ADR-0011 draws the flag as cloth._
- A new mark: the flag's triangle, three stripes, and a broken middle stripe. `scripts/brand.py`
  draws it in two versions, `mark.svg` for light grounds and `mark-light.svg` for the dark footer.
  A separate icon is drawn for small sizes.
  _Amended 2026-12-23: the triangle carries a five-pointed star, cut out of the triangle so the
  background shows through. `scripts/brand.py` draws it in `star` and `drawing`, shared by `mark` and
  `icon`. The browser tab icon, `favicon.ico`, the installable icons, the touch icon, and the shared-link
  pictures all use the same mark. The icons are drawn on white so they read on light and dark tabs.
  Before this date the icon was a simplified white triangle on navy._
- No seal or emblem of any body, and no claim to be an official government site. The notice strip
  and the footer say the registry is independent.
- Motion stops under reduced motion: the banner is drawn once and the counts show their final
  figures. _Amended: the cloth stops under reduced motion, as ADR-0011 sets out; the counts are unchanged._ Every page works without scripts.
- Risk stays bars and a word, as in ADR-0009.

## Rationale

- The earlier look felt generic. A single typeface and flat bands give the page a plainer, more
  official-looking reading without copying any agency's seal.
- The fingerprint mark was not legible. The flag triangle and stripes read at sixteen pixels.
- Motion is decoration. A reader who asks for less motion gets the same facts without it.

## Consequences

- `ASSET_VERSION` was raised to `8`, so cached styles, scripts, icons, and marks were replaced. The value at the time was `8`; the current value is in [[src/Constants/App]].
- Changing a colour means running `scripts/brand.py` again so the marks match the palette.
- Pages depend on no script for their facts; the banner is added on top (the count-up was removed on 2026-12-23).

## Grill Log

- Q: Why keep the flag colours at all? A: A reader from the territory recognises the place at once.
  The stripes and triangle are not a seal.
- Q: Why not a serif heading face? A: One family keeps the page to one voice and one file to load.
- Q: Why stop motion under reduced motion? A: The banner adds nothing a reader needs to act.

## Referenced by

[[decisions/_MOC]] · [[decisions/ADR-0009-visual-identity]] · [[decisions/ADR-0011-cloth-banner]] · [[src/View/Layout]] · [[src/View/Components/Parts]] · [[architecture/_MOC]]
