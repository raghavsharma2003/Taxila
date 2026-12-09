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

## Q4 (2026-12-09). A compare answer board that fills its "?" cell is refused as "another figure"
- **What:** Learning 022 rule 1 and 023 rule 1 (`--d34`, `--d35`) ask a card posed over a board that draws "?" for the
  answer board "that fills the slot". On `compare@1` the checker's same-figure rule for answer boards compares every
  item, so an answer board whose only change is "?" → the value is refused. The fixer tested s3 c1 of c4-maths-ch03-t02:
  posing "Theek neeche ?" with answer "Theek neeche 15 tareekh" is rejected.
- **Where:** `scripts/lesson-scripts/check.mjs` (the answer board's same-figure check vs Learning 022/023 rule 1);
  `reports/fixer-c4-ch03-t02.md`, "Fourth pass (M9)", question 1.
- **What S4 did meanwhile:** took the calendar cards off "?" (boards name the cell: "Theek neeche: agla Friday"; reasons
  name the date) and moved the own steps onto scales, whose marks may differ. All seven modes pass that way.
- **What S4 would do:** let a "?" item that the answer board fills count as the same figure (a checker change: SK's or
  main's); the calendar cards could then draw 15, 7 and 27. Distinct from S4-R5 (`mark.add`).

## Q5 (2026-12-09). `number-line-scale@1` writes "khaane" on a span; the lesson's count word is "chhalaang"
- **What:** in c4-maths-ch04-t02 s3 (number lines), the answer board of e1 writes the template's "7 khaane" while she
  says "7 chhalaang"; the span label reads any other count word as a length. One name for one thing is lost on the board.
- **Where:** `reports/reader-c4-ch04-t02.md`, C2 and "Questions for main"; ST's `number-line-scale@1` spans.
- **What S4 does meanwhile:** leaves the board as it is (C, not a fault the script can cure).
- **What S4 would do:** ask ST to accept the lesson's own count word on a span (a template change; not S4's).

## Q6 (2026-12-09). `skillRemediation` fires on a driven row where a named wrong answer gets its own reason
- **What:** c4-maths-ch04-t01 s2 e2 now names "daayein wale ka" as a wrong answer (`wrongAnswers`, with its own reason).
  On six drives that give it, the predicate `skillRemediation` fires: it looks up the card's misconception and expects
  that remediation said, while the walk records a named wrong answer with no misconception id and uses its reason as the
  help (which is what R6 asked for). The four children of `dry.sh` never reach it: the gate is 0 apart from M4 rows.
- **Where:** `reports/fixer-c4-ch04-t01.md`, "Fifth pass"; drives in scratch `f-c4-ch04-t01/drv5*`; commit 75186a5b3.
- **What S4 would do:** leave the script; the predicate skips a row where `cell.wrongNamed` ≥ 1 (a predicate change for
  main / to-brain; S4 does not edit predicates). Listed in each REPORT under the walk order.

## Q7 (2026-12-09). The code grader marks right replies wrong; where does the script's accept list stop?
- **What:** at a card whose key is short (a number, yes/no, an option), a reply that matches no accept form is graded by
  code, and code marks it WRONG in three families found by four topics' drives (reads 6 to 8 of c4-ch03-t01, c4-ch03-t02,
  c4-ch04-t01, c4-ch04-t02, about 2,000 driven replies): (1) a right answer said with its method: "dugna karke 32",
  "5 jodke 15", "aadha karke 6", "54 mein se 9 ghatao toh 45" (the grader reads "dugna"/"aadha" as numbers, sees
  unmatched numbers, says wrong); (2) a yes-side reply without "haan": "yeh sahi hai", "usne sahi likha", "sach hai";
  (3) a correction: "18 nahi, 17", "8614 hai", "50 even hai". Each read adds forms the last fixer did not list; the
  phrasing of a child is open, so accept lists do not converge.
- **Where:** `reports/eighth-c4-ch03-t02.md` (A1, question), `reports/eighth-c4-ch04-t01.md` (A1),
  `reports/seventh-c4-ch03-t01.md` (A1); drives in scratch.
- **What S4 does meanwhile (S4-R9):** the script's accept list takes (a) every form the script itself invites (its
  prompt's options, its Hindi form, its reask, its help's last words), (b) the bare value and "N hai/hoga", the short
  yes/no forms with and without "haan"/"nahi" including "sahi hai/theek hai/galat hai", and the bare correction of the
  value the card asks; wrong forms named within the cap. Method-phrased answers ("X karke N"), long reasons, and replies
  that state several numbers are listed for the grader and do not hold a topic back.
- **What S4 would do:** the grader reads "<method> karke N" / "... toh N" as N, and at a yes/no key passes an unmatched
  reply that carries "sahi/theek/sach" to the model rather than marking it wrong (a classify.js change: main's /
  to-brain's). Then the scripts' lists stop where S4-R9 draws the line.

## Q8 (2026-12-09). When does the reply-form tail close a topic?
- **What:** since M16 every A/B a reader finds on the four topics in the loop is one kind: a reply form inside the
  script's part not taken (a sibling of the last fixer's forms: the question's own verb, a restatement, a correction).
  Each read drives 200-960 fresh lessons and finds 2-44 new misses; each fixer adds them and their kin. The tail shrinks
  but does not end, while ch07-t01, ch09-t01, ch14-t01 wait unstarted.
- **What S4 would do:** close a topic when its last read finds no A/B outside reply forms and a fresh reader sample of
  ≥ 100 in-scope forms finds ≤ 2 misses (those fixed and listed, no further read); or start the unstarted authors now.
