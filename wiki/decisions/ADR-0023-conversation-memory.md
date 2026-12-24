---
type: adr
status: ACCEPTED
date: 2026-12-23
tags: [adr, assistant]
---

# ADR-0023 — The assistant keeps a short structured memory of the conversation, not the transcript

## Context

Short follow-up questions lost the organization being discussed. A question such as «¿y las multas?» after
a question about one organization was answered as if no organization had been named.

A study of long conversations (arXiv 2505.06120) found that models get lost mostly by assuming too early and
then leaning on their own earlier wrong answers. A fix that keeps the whole transcript repeats those wrong
answers.

The tensor library has sequence layers, but its automatic gradients do not build natively yet, so a recurrent
or attention model cannot be trained here. The site must also answer in milliseconds on a free tier.

## Decision

Keep a short structured memory instead of the transcript. It has five parts:

- `sobre`: the organization at hand.
- `antes`: up to six organizations before it, separated by dots, last first.
- `tras`: the last intention answered.
- `ano`, `sector`, `causa`: the filters of the last list.

The memory travels in the address and in hidden fields. It is never kept on the server.

- Spanish and English share the memory, so a conversation may change language.
- Asides (a phone number, a price, a law) do not clear the organization.
- A list about the whole registry puts the organization behind, in `antes`.
- «La anterior», «compara los dos» and «¿de qué hemos hablado?» read this memory.
- When an answer relies on the memory it says «Sobre <organization>», so a wrong guess can be seen.
- An unknown name is said to be unknown. It is never answered with the previous organization.
- When unsure, the assistant asks back.

## Alternatives rejected

- A recurrent or attention model: it cannot be trained natively yet, and it is too slow and heavy for the free tier.
- Generated text that restates the conversation: see [[decisions/ADR-0012-records-not-generated-text]].

## Consequences

- Answers remain records, never invented.
- Seven organizations at most are remembered. Older ones fall out of `antes`.
- The English assistant uses word clues, not the trained model, so it understands fewer phrasings.
- The model of [[architecture/TRAINING]] reads the last intention as an extra input for short questions.
- The server keeps nothing about a conversation between two requests.

## Referenced by

[[decisions/_MOC]] · [[architecture/TRAINING]] · [[decisions/ADR-0012-records-not-generated-text]] · [[CHANGELOG]]
