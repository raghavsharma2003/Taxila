# Round d40, builder A (worktree taxila-d40a, branch main/d40a)

## Items as built
**A1.** At the open closing question, a request is a request: a picture, Hindi, "phir se bolo", "pata nahi", the AI question or a side-topic gets what it would get at a card, and no line is graded unless the reader reads an answer in it. Where it lives: `closingOpen` (state.js), used by `readByAsked` (turn.js, which no longer drops the request), `helpRequestOf` and `helpPartOf` (TEACHBACK_PART). The help itself comes from `pickHelp`, the same function a card uses, through `helpBefore` and `closingHelpPlan`. A picture uses `pictureKindOf` (`closingPicture`, which draws the view with its viewCaption). A repeat or a side-topic uses `closingAskAgain`. Her AI line uses `honestTasteLine` (say.js).
**A2.** The closing question's named wrong answers get their own reason first. `wrongAnswers` is now in `teachbackGrade`/`targetFor`, and `answerAt` keeps `wrongNamed`, so `namedReasonOf` fires.
**A3.** A miss turn at the closing question is never empty. `breakL2` no longer breaks a help turn there; when the turn is over budget, `closingHelpFit` puts the invitation where the question was.
**D1.** A follow-up card is said over its own board. Where `switchFits` says the help's board and the card's board do not fit in one turn, `helpStay` splits: the help ends on its check-in and the card comes next.
**Driven gate fixes.** say.js: the short ask is not used after an invitation turn (`askNot`). help.js `goOnPlain`: it now uses helpJoint's `rotationPick` and records which form it said.
Tests: `tests/r8-d40-056a.test.mjs` (the d39 tb* drives, 8 A1 walks, and a long `simpler` copied into a temporary folder for A3) and `tests/r8-d40-056d.test.mjs` (reread-1 and reread-3). Both run the whole gated list.

## Red list, before → after
- tbBahar 58 capBeforeOwnReason → 0
- s2-rem-sayalt 44 boardChange → 0
- pw-own-3 38 shortAskKind → 0
- jointRotation on pw-own-give 40, pw-step-wrong 44, s3-own-told 60 and s3-step-told 58 → 0
- pw-own-give 40 spentBeforeWorkedWhy → still fires (named below)

All 12 d39 drive files: 69 gated flags → 62. Of those, 61 are unchanged and outside my items, named not fixed:
- c5-ch02-t03: helpLadder, skillRemediation, keyAfterFive, helpNotOwn
- c6-ch06-t01: e2-29, s3e2-30, s3c2-*
- A bare "haan" at the closing question (tb-all 56/58, s3c2-* 60/62): cardWholeAfterTryOrYes and waitSecondNotReask. The wait ladder is not built at the closing question.

## Matrix
`check rc=0`, every gated predicate is 0. Two rows changed, both only in which go-on form is said (the goOnPlain rotation):
- steady c5-ch02-t03 72: "Achha, ab aage chalte hain." → "Theek hai, ab agli baat."
- steering c4-ch01-t02 16: "Chalo, ab agli baat dekhte hain." → "Theek hai, abhi aage badhte hain."

I read both with the turn before: true, plain go-on lines, boards and pages unchanged. No pins moved.

## Stopped for main
1. **C1: a clash with gated `ownKeyNoReason`.** I built it: the turn after a told own step said "Toh poora jawab: 15 pencil ka 1/3 = 5 pencil, kyunki …". On pw-own-give 40 and s3-own-told 58 `ownKeyNoReason` flagged it. That check holds d37 note B: after the key, only the worked *reason* may be said as help, "never its answer". I took the code out (kept in scratch: `d40/builder-a/c1-stop/`).
2. **D2: two clashes.**
   - Ending the no-picture turn on the re-ask (offtopic c4-ch01-t02 26) makes it the third turn running at one question, which B4's gated `questionThreeRunning` flags.
   - Dropping the line over a written table (pw-pic-both 32) is flagged by gated `pictureNoLine`.
   - Not built.
3. **tbPic 56 pictureCaption.** The A1 turn (no-picture line, help, question) is read as "a picture after a key" because the turn before opened on the last card's verdict. The predicate's live-question exemption covers rows with a card or a step ask, and closing-question rows have no `card`. Listed as STOPPED in the test.
4. **pw-own-give 40 spentBeforeWorkedWhy: the script's.** The own step's `why` and the worked example's `why` (c4-ch05-t01 s2) differ by two words. Saying the worked why trips gated `helpRepeats`; not saying it trips `spentBeforeWorkedWhy`.
5. **a1-park-miss** (park, a miss, then the wrap): `waitSecondNotReask` reads the wrap's turns as a wait at the closing question. This is the predicate's reading near item B; the case is left out of my tests.

## Least sure of
- `closingPicture` relies on the brain's picture path for a teachback move. It is proved on c4-ch05-t01 only.
- After the jointRotation fix, "…koi baat nahi. Koi baat nahi, chalo aage badhte hain." now occurs (helpSpent then go-on form 1). No predicate flags it.
- The commit covers A and D together: they share state.js.

## Commits
c135d9745 (code and tests); this report.
