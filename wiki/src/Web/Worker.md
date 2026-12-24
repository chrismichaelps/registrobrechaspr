---
type: module
status: ACTIVE
date: 2026-12-23
tags: [module, web]
---

# Worker (trabajador.js)

Source: `public/trabajador.js`

The service worker, served at the root as `/trabajador.js` (`Constants.Routes.WORKER`, served by [[src/Web/Static]]). It keeps the guides on the device, answers pages from the network first, and, once a day at most, checks the followed organizations for new cases.

## Interface

- `install`: caches the shell `guias-<version>`: `/sin-conexion`, `/carta`, `/plan`, `/accesibilidad`, the guide pages, the style sheet, the script, `ajustes.js`, the marks, the font, and `/mis-organizaciones/lista`.
- `activate`: deletes older caches. The shell and `avisos` are kept.
- `fetch`: for same-origin GET requests. The network answers first; when it fails, the shell answers. A page that is not in the cache gets `/sin-conexion`.
- `periodicsync` with the tag `casos`: runs the check.
- `notificationclick`: opens `/organizacion/<slug>`.

## Depends on

- Browser APIs only: Cache, Service Worker, Periodic Background Sync, Notifications.
- Pages it caches: [[src/View/Pages/Offline]] · [[src/View/Pages/Plan]] · [[src/View/Pages/Reader]] · [[src/View/Pages/Guides]].

## Invariants

- The version comes from the `v` query of the script's own address (`ASSET_VERSION`), so each release has its own shell cache.
- A plan address with a query (`/plan?...`) is never answered from the cache. Its address holds private choices.
- Only same-origin GET requests are handled. Others go on unchanged.
- The followed list is mirrored into the Cache API (`avisos`, entry `/avisos/seguidas`), because a worker cannot read `localStorage`. The worker reads `/mis-organizaciones/lista`, which holds every organization, so the server does not learn who is followed.
- When the case count of a followed organization changes, a notification names it and the mirror is updated.
- The periodic check runs only where the browser allows it: Chrome and Edge, once the site is installed. The browser decides when it runs ([[decisions/ADR-0016-letters-and-alerts-in-the-browser]]).

## Referenced by

[[src/View/Pages/Organizations]] · [[src/View/Pages/Offline]] · [[src/Constants/Routes]] · [[src/Web/Static]] · [[architecture/SECURITY]] · [[decisions/ADR-0016-letters-and-alerts-in-the-browser]] · [[src/_MOC]]
