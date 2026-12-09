# Round d41, S6: questions for main

## Q1 (2026-12-09; answered by main: RULINGS M1). Plain and --d36 modes ask a quick question on every explain beat; --standard refuses one
- What: once a staged script is brought to today's standard it has asked worked steps and the D27 joints (`isD27`), so the
  plain and `--d36` modes fire "every explain beat has a quick question (dc-r8-director27)" on every beat, while
  `--standard` (Learning 017 B.1) refuses a quick question on a beat that fits its turn. No script passes all three.
  RULES asks all three to exit 0.
- Where: c6-maths-ch02-t01 at e17e5219 (plain 8 rows, --d36 8 rows: s1 e1-e3, s2 e1-e3, s3 e1-e2; --standard 0). Every
  staged script of the batch that gets asked steps will meet it (S4, S5, S7 too).
- What I would do: add each topic to `STANDARD_STAGED` in `scripts/lesson-scripts/check.mjs` (one line, as main did for
  c6-maths-ch07-t03 on 2026-11-23) in a separate commit when its reads say "ready", so `isD29` holds it and plain/--d36 then
  pass. Until you rule, S6 holds its scripts to: --standard 0, and plain/--d36 0 apart from these quick-question rows.
  (SK edits check.mjs in parallel; the one-line list change merges trivially.)

## Q2 (2026-12-09; answered by main: RULINGS M2). Gated `noPictureThenBoard` on steering 14 of c6-maths-ch02-t01: the walk's?
- What: the steering child asks for a picture again at e1's check-in after its key; e1's `compare@1` boards have no second
  view, so help.js (to-brain 054 A) says the no-picture line and goes on into e2, whose board comes up mid-turn at e2's
  point (not at a card's first word, the predicate's exception).
- Tried by the author: a `pictureBoard` on e1 (a room's floor from above, a corner marked). It drew, but the next "ek aur
  picture" then went on to e2's card without its point (4 more gated rows: steering 16/18 orderParts, partOnce,
  pictureDrawn, orderDisplaced). Left out.
- What I would do: list it for the walk order (keep the board up on the go-on turn, or start e2 on the next turn), and
  count the topic's gate as met with this one row listed. If you rule it the script's, say which way (a picture on e1
  that the walk can carry, or a different e1 board).

## Q3 (2026-12-09; answered by main: RULINGS M9). The d32-d35 lists: is a d41 topic also held to --d32, --d34, --d35?
- What: the three worked staged scripts (c4-ch01-t02, c4-ch06-t01, c6-ch07-t03) and the six live ones are members of
  `D32_READY`, `D32_PICTURES_READY`, `D33_READY`, `D34_READY`, `D35_READY` as well as `STANDARD_STAGED`, so they are held to
  Learning 020-023's rules (hindi forms that are not the card's words, rule 1; a picture for every asked/own step board with no
  second view, rule 7; whyAltAsHelp with no wrongIfMis, 022 rule 4; a statement over a board that does not draw it, d35).
  RULES names only plain, --standard and --d36, and M1 only STANDARD_STAGED.
- Where (each passes plain/--standard/--d36 and --d33): c6-maths-ch07-t04 (now in STANDARD_STAGED, 920ddebc): --d32 28,
  --d34 2, --d35 6; c6-maths-ch02-t01: --d32 41, --d34 5, --d35 11; c6-maths-ch07-t05: --d32 5, --d34 13, --d35 10. The rows
  read as real faults (e.g. ch07-t04 s2 worked "30" stated over a board that does not draw it; hindi forms 80-100% the
  card's words).
- What I would do: hold every S6 topic to --d32/--d33/--d34/--d35 too (a fixer pass per topic, read like any other, blind
  re-solve of the changed cards), and add each to those lists with STANDARD_STAGED at ready. Until you rule I go on with the
  read loops as they are and start the remaining authors with the d32-d35 modes in their checks.

## Q4 (2026-12-09; answered by main: RULINGS M15). Cards that compare drawn angles by eye (c6-ch02-t02): M7's reasoning?
- What: s2 e1, s3 e1, s3 e3 and s3 rem[1].then ask which drawn angle (A/B, P/Q, M/N, G/H) is bigger; the lesson is before
  degrees, so no number can be spoken, and "N is wider" says the key. The blind solver (no board) flags them "picture".
- What I do meanwhile (S6 RULINGS S5): as M7, the figure stays on the card's held board, the prompt points at it, a reader
  checks the held board decides the answer, and s3 e3's prompt is rewritten to point at the board. If you rule these must
  be answerable by ear, the cards need another design (say what).

## Q5 (2026-12-09; not blocking). M16 against checker rule 10 (an accepted form the reask states)
- c6-maths-ch05-t01 s1 c2 (key Yes; reask "…7 se … bant jaata hai?"): M16 wants the forms the script invites accepted,
  and the reask invites "bant jaata hai"; the checker's rule 10 refuses an accept form the reask itself states. The fixer
  left the bare "bant jaata hai" out (graded wrong by code). Listed in REPORT under "Replies the grader marks wrong".
  What I would do: leave it so; main decides whether M16 or rule 10 gives way for a yes/no card.
