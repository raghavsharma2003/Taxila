# Round d40, builder R2: stop note (the owner paused all work)

Every finding of review-2 reproduced on the reviewer's probes before any change (p750, os, r10, rot, neg; the g7, g8, g9 drives). Tests: `tests/r8-d40-review2.test.mjs`, through the whole gated list.

## Items
- **R14: built and proved, 84a420deb.** `namedOfRow` (help-predicates.mjs): a row that carries a grade record (`misconceptionId`) and no `wrongNamed` counts as 0. The child's words are read only for a row with no record. Pins: p750 rows flag skillRemediation +1/+3/+5 and helpLadder +3 (red before, green after); the same rows with no record stay clean. builder-k.md is corrected in the same commit.
- **R15: built and proved, e92677330.** `orderStays` `unitOf` folds teachback:answer only on a turn carrying the key's seam. Pins: r-hin-clar 58 with the answer board and no key flags (red before); r-clar3 58 stays clean.
- **R16: built and proved, 72901b2a2.** `wrapCutsWait` replaces `wrapInFourth` (d37b): it flags a wrap after a wait's first, second or third turn, or after a try-first. Excused only by column `stop` (the walk's stopping wrap), column `right`, or the key said. Pins: the reviewer's cuts A, B, C, E flag (B red before); r5-park-miss, a tired bye and a bye stay clean.
  - Untold ends the walk may make rightly:
    - The stopping wrap: a goodbye, a tired bye, a second stop, the stop chip, a switch (OWNER RESET 2026-10-04 #7, dc-r7-stop-limits, main's 035). Recorded as column `stop`.
    - `pastBrief(hardStopAt)` (Learning patch 006).
    - The Hint sheet's `skip` at the teach-back (`helpMove`, since 2.4 e587ee9d5).
    - The last two carry no record on the row, so they are not excepted: main to rule.
  - No walk fault was found.
- **R13: built and proved, aff76a001.** `negatedWord` reads by clause; the bare-denial clause is in. g7, g8 and g9 now hear `wrap.ack`; the other nine read as before (both seeds). Four drives are in `c6-ch06-t01-review2.json`.
- **R17: STOPPED, not committed.** It clashes with gated `wrapAckFirst` (W1) and `wrapTwoTurns`: both require the wrap's turn to open on an acknowledgement form. Putting the ack first would break `orderAnswerFirst` (AI line first). The built diff is in scratch `d40/builder-r2/r17-stopped.diff`:
  - turn.js `readByAsked` keeps `identity`;
  - state.js routes it to `toWrap({identity})`;
  - say.js puts the AI line in the ack's place.
- **R18 B1: STOPPED, not committed.** With the one matcher (seams.js export, imported by dry-predicates), the only new gated flag on the before matrix is r-ai2 60 `readerAsideColumn`. Its card exemption (`!cardIn(p)`) does not know the closing question (as R3 did not), so "bilkul fit" after "AI line + closing question" reads as an aside answer. Diff in scratch `d40/builder-r2/b1-stopped.diff`.
- **R18 B2: built and proved, db7adb730.** `helpJoint` uses `rotationByAge`. The reviewer's rot cases have no repeats (2,3,3 before). The 13 test files naming the rotation pass.
- **R18 B3: built and proved, a8fcfee9b.** A picture is passed over in the run. The run's n reads 2 at r-clar-pic-clar 60 (instrumented in scratch; 1 before). No row records it, because the told answer moves to the answer part (C1). The test pins the rows equal to clarify, clarify's. Three drives are in `c4-ch01-t02-review2.json`.
- **R18 C: UNFINISHED, f2cb65ae2.**
  - Built: `keyValueWithUnit`; `keyToldAsWhy(r, script, lang)`; `lessonFlags({lang})`.
  - Its pins pass, the flag pins red before.
  - Not done: the before matrix re-check with it, and the test files naming keyToldAsWhy, keyAfterFive and lessonFlags.
  - Risk: a key told in Hindi number words with a unit ("das hisse") no longer counts.

## Pins moved
`tests/r8-d40-056g.test.mjs` G1 (in aff76a001): `*-review2` files are counted beside d39's 46 and the first review's 16. Both numbers are still pinned.

## What the final proof still owes
- The after-matrix (`dry.sh`) against my before-matrix (`d40/builder-r2/before/m`, at 8246e62ff, rc 0/0).
  - Predicate-only re-checks of it: R14 to R16 move no flag.
  - The walk changes (R13, B2, B3) are not yet walked.
- `npm run test:drives`.
- The grep'd test files for `negatedWord`/`wrapReplyKind` (052e, 053b, 056b passed), for `stepCells`, and for R18 C.
- `npx tsc -b`.

## Main must know
- R17 and B1 need rulings on `wrapAckFirst`/`wrapTwoTurns` and on `readerAsideColumn` at the closing question.
- After the closing key's check-in, "samajh nahi aaya" and "pata nahi" get the wrap with "Achha, theek hai." / "…shukriya." (kc-clar-clar, c6-tb-cc in scratch `x3`).
