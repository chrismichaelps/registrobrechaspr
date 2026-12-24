---
type: adr
status: NOT ADOPTED
date: 2026-12-23
tags: [adr, training]
---

# ADR-0019 — Joint-embedding predictive training is not used for the question model

## Context

The question model at `/preguntar` classifies a question into one of 33 intentions ([[architecture/TRAINING]]).
Two papers proposed joint-embedding predictive training as a way to learn better representations from few
labels (arXiv 2509.14252 and 2511.08544). The method adds a loss that predicts the embedding of one view of a
phrase from another. It was tried here for the question model.

## Decision

- Keep the present model: a linear model over the phrase features, as shipped in `model/preguntas.json`.
- Do not add the joint-embedding loss to the training program in `model/`.

## Method

- Data: 2,234 training phrases, each said in six ways, over 33 intentions.
- Evaluation: 5-fold cross-validation, grouped by phrase, so that the ways of saying one phrase never fall in
  both the training and the test part.
- Encoder: 64 dimensions for the network variants.
- The exam file was not used.

## Results

| Model | Right | Right when sure |
| --- | --- | --- |
| Present linear model | 74.9 % | 89.4 % |
| Small network (8 seeds) | 76.5 % ± 0.5 | 83.1 % |
| Same network with the joint-embedding loss (8 seeds) | 76.6 % ± 0.5 | 83.3 % |

The gain of the loss is within the noise of the seeds. With a quarter of the labels it did not help either.
On one seed: linear 54.6 %, network 53.4 %, network with the loss 53.8 % at best.

## Rationale

- The gain is within the noise, so it does not justify a new loss and its tuning.
- The present model is more reliable when it is sure, which matters more here than a small gain in total.
- The present model is simpler to train, read, and keep.

## Consequences

- `model/` is unchanged. The site and [[decisions/ADR-0012-records-not-generated-text]] are unaffected.

## Referenced by

[[decisions/_MOC]] · [[architecture/TRAINING]] · [[CHANGELOG]]
