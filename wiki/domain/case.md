---
type: domain
tags: [domain]
date: 2026-12-22
---

# Case

A case is one event recorded in the registry. It is either a breach or an incident.

## Types

- **Breach:** a confirmed or reported exposure of personal data.
- **Incident:** an attack without proven exposure of data.

A case is never counted as both. Breach and incident figures are shown separately and never added
together ([[decisions/ADR-0003-breaches-and-incidents]]).

## Certainty

| Value | Meaning |
| --- | --- |
| `confirmado` | confirmed by the organization or an authority |
| `reportado` | reported by a source; not officially confirmed |
| `disputado` | denied or contested by the organization or others |
| `posible` | indicated but not confirmed by any source |

## Risk

Risk (1 to 4) belongs to the case. When risk is absent, the page shows "por determinar"
(to be determined). See [[domain/risk]].

## Origin

An origin groups cases that come from one provider event, such as one vendor failure that affects
several organizations. Cases with the same origin are shown together.

## People affected

When the number of people is unknown, the page does not show zero. Unknown is shown as unknown.
Zero is shown only when a source states that no people were affected.

## Rules

- A case with no certainty is never shown as confirmed.
- A case changes certainty only with a new source and a review date.

## Referenced by

[[domain/_MOC]] · [[domain/evidence]] · [[domain/organization]]
