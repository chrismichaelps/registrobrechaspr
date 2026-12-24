---
type: moc
tags: [moc, seams]
date: 2026-12-22
---

# Seams

A seam is a point where the system touches something outside itself. Each seam has one owner in the code.

| Seam | What it touches | Contract |
| --- | --- | --- |
| Database API | PostgreSQL over HTTPS, through named functions | [[grammar/database-api]] · [[seams/DatabaseApi]] |
| Health breach portal | public portal of the health agency | source of health-data breaches |
| Technology agency quarterly reports | public incident reports | source of incidents and sectors |
| Federal advisories feed | security advisory feed | source of threats |
| Securities filings | public filings with the securities regulator | source of disclosures |
| Press | cited press reports | backup source; initial certainty |
| Browser | local storage and the HTML the visitor receives | follow list; no personal data |

Public sources are read at import time. The server does not query them on each page.

## Referenced by

[[00-INDEX]] · [[architecture/_MOC]]
