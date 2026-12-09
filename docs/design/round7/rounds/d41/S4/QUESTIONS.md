# S4 questions for main (round d41)

## Q1 (2026-12-09). Plain mode and --standard pull apart on a staged worked example's asked step
- **What:** Learning 017 A.4 allows one told step (at most 10 words) before a worked example's first question; the live
  scripts meet it with an asked step (`steps[].ask`). In a staged script not in `STANDARD_STAGED`, an asked step switches
  on director27 in plain mode, which then demands a quick question on every beat (8 errors in c4-maths-ch03-t01);
  `--standard` refuses a quick question where point and card fit. Both cannot hold with an asked step.
- **Where:** `scripts/lesson-scripts/check.mjs` (`STANDARD_STAGED`, director27's quick-question rule); found on
  c4-maths-ch03-t01 by its author (`reports/author-c4-ch03-t01.md`, question 1).
- **What S4 does meanwhile (S4-R2):** one told step of 10 words or fewer, the old second step moved into the child's own
  step; all three modes pass.
- **What S4 would do:** add each topic to `STANDARD_STAGED` once it passes `--standard`, then give it an asked step. That
  is a checker change (SK's or main's), so S4 does not make it.

## Q2 (2026-12-09). Gated rows the authors and the cold readers both judge the walk's
- **What:** (a) a second picture request at a keyed card's check-in, once that card's picture is used (or where it has
  none), moves the lesson on: the walk says the no-picture line and goes to the next beat with its point unsaid (or puts
  the next point's board up at the point), tripping gated `noPictureThenBoard`, `pictureDrawn`, `orderStays`/`orderParts`,
  `partOnce`, `boardOfSaidPart`, `captionPart`. (b) A picture asked at a point's check-in gets the held board's
  `viewCaption` and no picture (`replyPointCardNext`, offtopic 24 in c4-ch04-t01): a `pictureBoard` on the card does not
  reach it, and every board must carry a `viewCaption` (director23 C).
- **Where (rows):** c4-ch03-t01 steering 16 (4 gated lines); c4-ch03-t02 steering 16 (2); c4-ch04-t01 steering 16 and
  offtopic 24. Readers: `reports/reader-c4-ch03-t02.md` ("the author is right: both rows are the walk's"; `viewBoardOf`
  null for every template the lesson uses, one `pictureBoard` per card, dropping e1's picture only moves the fault to row
  14), `reports/reader-c4-ch04-t01.md` (tested in a mirror: steering 16 trips with or without a picture on e2; offtopic 24
  unchanged by a pictureBoard on the card).
- **What S4 would do:** list them for the walk order (the walk says the no-picture line and stays on the card, repeating
  its check-in; a picture at a point's check-in uses the next card's `pictureBoard`), and count these rows as the walk's
  in each topic's gate. S4 will not bend the scripts to hide them (R4).

## Q3 (2026-12-09). c4-ch04-t01: cards with no honest picture, and a knock-on walk row
- **What (a):** under S4-R4 the fixer gave 13 cards a `pictureBoard`; for these it found none that does not write the
  key or its digits: s1 c1, c2, c3, rem[0].then, rem[1].then; s2 c2, rem[1].then; s3 c1, c2, rem[0].then, rem[1].then;
  the teach-back. S4 adds no `PICTURE_NONE` entries (M4's instruction). The checker does not require them today (the
  topic is not in `D32_PICTURES_READY`), so the topic passes; the walk says the no-picture line at those cards.
- **What (b):** steering 18 `orderDisplaced`, which the fixer reports as a knock-on of steering 16 (M4 kind a). The second
  reader judges it now.
- **Where:** `reports/fixer-c4-ch04-t01.md` (fc4e99069, 3842f7910).
- **What S4 would do:** (a) list the cards in the REPORT for main to enter in `PICTURE_NONE` if it agrees; (b) if the
  second reader confirms no script cure, list steering 18 with steering 16 under M4.
