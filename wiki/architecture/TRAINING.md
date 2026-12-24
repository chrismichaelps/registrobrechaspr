---
type: architecture
tags: [architecture, assistant, training]
date: 2026-12-23
---

# Training the question model

The question page at `/preguntar` uses a classifier that is trained outside the site. The training
lives in the separate package `model/`. It depends on the PUDA package; the site does not.
The decision is in [[decisions/ADR-0012-records-not-generated-text]], and the memory of a conversation
is in [[decisions/ADR-0023-conversation-memory]].

## Files

| Path | Holds |
| --- | --- |
| `model/data/entrenamiento.tsv` | 3,641 training phrases over 44 intentions. Each line is the intention, a tab, the phrase, and an optional third column: the intentions (comma separated) that may have been answered just before |
| `model/data/ensayo.tsv` | 113 phrases used as a rehearsal check, run before the exam |
| `model/data/examen.tsv` | 409 exam phrases, none of them in training |
| `model/data/palabras.txt` | everyday words that must not be read as organization names |
| `model/src/Train.pudu` | the training program |
| `model/src/Phrases.pudu` | reads the phrase files and makes varied ways of saying each one, with fillers and typing errors |
| `model/src/Assistant` | a link to `src/Assistant`, so training and the site read a question the same way |
| `model/preguntas.json` | the trained model, written by training and read by the server |

The server reads the model from the path in `Constants.App.QUESTION_MODEL`.

## Steps

1. Edit `model/data/entrenamiento.tsv`.
2. From `model/`, install the packages with `pudu install`.
3. Build the program: `pudu build src/Train.pudu --native -o /tmp/entrenar`.
4. Run it: `/tmp/entrenar`. A run takes about 25 seconds and about 1.2 GB of memory. An earlier
   version that used one full batch needed nearly 5 GB.

The run trains, checks the held-out phrases, checks the rehearsal file, sits the exam, prints the
misses of the held-out phrases and the rehearsal file, and writes `model/preguntas.json`.

Restart the server after writing the file. The server reads it once, at start.

## Follow-up questions

A question is often a follow-up to the one before it. The model gets the last answered intention as an
extra input, but only for questions of up to six words. So a short question such as «¿y los multaron?»
is read as a follow-up to the last topic, while a long question is read on its own words.

The third column of `entrenamiento.tsv` lists the intentions that may come just before a phrase.
A phrase with no third column is trained with no previous intention.

## Training settings

| Setting | Value |
| --- | --- |
| Mini-batches | 256 phrases |
| Rounds | 60 |
| Momentum | 0.9 |
| Weight decay | small |
| Feature places | 4,096 |
| Ways of saying each phrase | 6 |

## Phrase selection

The phrases were first chosen by swapping from a larger written pool. That method is history. The
training set grew from 2,234 phrases to 3,641. New phrases were written for the new intentions (`antiguas` and
`culpable` are the newest) and for follow-up questions, many in the formal register, and the older phrases were kept.

## Results of the shipped model

| Check | Result |
| --- | --- |
| Held out, 728 phrases | 610 of 728 right; sure: 447 of 471 |
| Rehearsal `ensayo.tsv`, 113 phrases | 109 of 113 right; sure: 91 of 93 |
| Exam `examen.tsv`, 409 phrases | 334 of 409 right, 81.7 %; sure: 242 of 253 |

### Comparison with the earlier model

Before this change the exam was 336 of 409 right (82.2 %; sure: 244 of 259). Now it is 334 of 409 (81.7 %;
sure: 242 of 253). The overall score is about the same. The improvement came from the rules and from the memory
of the conversation, not from the score.

### What made the gain

Doubling the training time alone changed almost nothing: 443 to 446 of 593 held out. More and better
phrases did the work. Training time is not the lever.

## Rules

- Never copy exam phrases into the training file. Once the exam is used to tune the model, its
  score no longer measures anything; write a new exam instead.
- The mistakes made on the exam are never read and its phrases never enter training. The exam has now
  been sat several times, so its score is less independent than it was.
- The mistakes made on the held-out phrases and on the rehearsal file may be read.
- The exam was seen before the last round. A few training phrases were added after trying the chat as a
  visitor, so the exam is slightly less independent than it was. Phrases of one or two words are repeated
  without openings, so a short question is not lost in a longer one.
- Phrases in the training file and the exam were all written by the same hand, not by real visitors. Real use may score lower.
- The phrases are written in the formal register, as [[decisions/ADR-0013-formal-neutral-spanish]] requires. Everyday words are still understood through [[src/Domain/Vocabulary]].
- Real questions may be added to the training file only when the person who asked has given consent,
  and never with names, numbers, or contact details.

## How the model reads a question

- The words are lower case, without accents or punctuation ([[src/Assistant/Words]]).
- Each word, the word before it, and three-letter pieces of longer words are hashed into one of 4,096
  places. The organization name and the year are masked first, so the model learns the kind of question,
  not the names. The three-letter pieces survive a typing error.
- For questions of up to six words, the last answered intention is added as an input, so follow-ups are learned.
- The model is a softmax regression: one score per intention, turned into likelihoods that add up to
  one ([[src/Assistant/Model]]).
- Tensors and the softmax come from PUDA. The gradient is written out by hand, because recording a
  tape does not build natively yet.

## How the model is written down

- Each weight is kept as a whole number from 0 to 90, written as one printable letter. There are 91
  letters, from character 35, skipping the backslash. So all the weights are one text.
- `zero` says which letter stands for nothing. `step` is what one unit is worth.
- The reason is speed at the edge. The file is read again for every question. A text is read at once,
  while a list of 172,032 numbers is read one by one.
- The file went from 442 KB to 189 KB, and is now about 197 KB. One run of a question in the edge build went from about 62 ms
  to about 13 ms. Accuracy is practically the same.
- Code: `letter` and `guesses` in `src/Assistant/Model.pudu`; `compact` in `model/src/Train.pudu`.

## Limits

- Forty-five per cent is the line below which the page offers choices instead of an answer.
- The model knows only the 44 intentions in [[src/Domain/Question]].
- Organization names are found by [[src/Assistant/Subject]]. A name the registry does not hold is
  reported as missing.
- The memory of the conversation is kept outside the model, in the address and in hidden fields. See
  [[decisions/ADR-0023-conversation-memory]].

## Tried and not adopted

Joint-embedding predictive training was tried on the same phrases. Cross-validation grouped by phrase showed
no gain beyond the noise of the seeds, so the present model was kept. See
[[decisions/ADR-0019-joint-embedding-training]].

## Research behind the design

These papers shaped the design of the question page. They are cited by arXiv identifier.

- **Size does not make a free writer safe here.** A language model of 175 billion parameters, trained on
  300 billion tokens (arXiv 2005.14165), still reports repetition, lost coherence, and contradictions.
  A freely writing model is therefore neither feasible nor safe for this registry.
- **Human feedback matters more than size.** The work on following instructions (arXiv 2203.02155) found
  that people preferred a 1.3 billion parameter model tuned on human feedback over the 175 billion
  parameter one. The answers therefore follow helpfulness criteria: answer what was meant, ask back when a
  question is unclear, use plain language, and avoid long hedging.
- **Facts come from retrieved documents.** Retrieval-augmented generation (arXiv 2005.11401) judged answers
  built from retrieved documents more factual, and allowed knowledge to be updated without retraining. This
  is the design here: the model only understands the question, and the registry supplies the facts.
- **Long conversations get lost by assuming too early.** A study of long conversations (arXiv 2505.06120)
  found that answers drift mostly when an early guess is built upon. The design here keeps a short memory and
  says which organization an answer relies on. See [[decisions/ADR-0023-conversation-memory]].

## The document detector

The detector marks the passages of the cited documents that answer a question. It is trained the same way as the
question model, from the files below.

- `model/data/parrafos.tsv`: 428 hand-written patterns in Spanish and English, with lists, places, and options.
- `model/src/Corpus.pudu`: makes up to 40 sentences from each pattern, 10,086 in all.
- `model/src/Fit.pudu`: the regression both trainings share.
- `model/src/Papers.pudu`: the program.
- `src/Assistant/Passages.pudu`: reads the sentences the same way in training and on the site.
- `model/documentos.json`: the trained detector, which the site reads.

Build and run from `model/`:

```
pudu build src/Papers.pudu --native -o /tmp/documentos
/tmp/documentos
```

Results: rehearsal 197 of 208 real sentences; exam 93 of 106 (88 %). In the exam, 32 of the 36 passages pointed
at were right, and 44 were worth pointing at. A corpus of 22,655 sentences did worse (88 of 106) and was not used.

Limits: the exam sentences come from the same eight documents, and the same author labelled them and wrote the
patterns. Other documents may do worse. The rehearsal and exam sentences are in the private `data/documentos/`,
not in the repository. See [[decisions/ADR-0026-documents-read-as-they-open]].

## Referenced by

[[architecture/_MOC]] · [[00-INDEX]] · [[decisions/ADR-0012-records-not-generated-text]] · [[decisions/ADR-0014-assistant-over-every-page]] · [[decisions/ADR-0023-conversation-memory]]
