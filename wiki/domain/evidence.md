---
type: domain
tags: [domain]
date: 2026-12-22
---

# Evidence

Evidence is the set of sources behind each case. Every case records where its facts came from.

## Sources

The registry reads public sources, listed in [[seams/_MOC]]:

| Source | What it supports |
| --- | --- |
| Health breach portal | breaches reported under health-data rules |
| Technology agency quarterly reports | incidents and the sectors they affect |
| Federal advisories feed | threats, vulnerabilities, and affected products |
| Securities filings | disclosure dates and material impact |
| Press | descriptions and initial certainty |

Each source supports only the fields listed for it. A field a source does not support stays
pending.

## Duplicates

Two sources that describe the same event are merged into one case. The case carries a note that
records the merge and the sources joined.

## Exclusions

A record is excluded when it does not describe an event in Puerto Rico, when it is a test, or when
it repeats a record without new information. Each exclusion is noted.

## Pending items

A case is pending when a source or a field is missing. Pending items show "por determinar" and do
not count in statistics.

## Limitations

- The consumer agency publishes no archive. A case that is no longer listed does not prove that it
  never existed.
- Absence of a source is not proof that no breach occurred.
- Press items are cited with their date. The registry does not verify them independently.

## Referenced by

[[domain/_MOC]] · [[domain/case]]
