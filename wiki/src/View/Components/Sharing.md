---
type: module
status: ACTIVE
date: 2026-12-22
tags: [module, view]
---

# View.Components.Sharing

Source: `src/View/Components/Sharing.pudu`

The buttons that pass a page on. What is shared is always the page's canonical address.

## Interface

- `fn buttons(message: Str, address: Str) -> H.Node` - a WhatsApp link with the message and the address, and a button that copies the link or uses the device's own sharing.

## Depends on

- [[src/Utils/Query]] · [[src/View/Components/Icons]]
- Standard library and packages: Std.Html.Build.

## Invariants

- The WhatsApp link works without scripts. The device-sharing and copy button stays hidden until the script shows it.
- The shared address is the canonical one, never a filtered or temporary address.

## Referenced by

[[src/View/Pages/CaseDetail]] · [[src/View/Pages/Cases]] · [[src/_MOC]]
