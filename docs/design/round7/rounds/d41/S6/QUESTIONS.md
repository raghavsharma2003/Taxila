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
