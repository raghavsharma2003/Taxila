# Round d40, builder A (taxila-d40a, main/d40a)

## Built
**A1.** At the open closing question, a request is a request, and no line is graded unless the reader reads an answer in it.
- `closingOpen` (state.js) marks the question open. `readByAsked` (turn.js) keeps the request. `helpRequestOf` and `helpPartOf` give the part TEACHBACK_PART.
- The help comes from `pickHelp`, the same function a card uses, via `helpBefore` and `closingHelpPlan`.
- A picture goes through `pictureKindOf` (`closingPicture` draws the view with its viewCaption). A repeat or a side-topic goes through `closingAskAgain`. The AI line comes from `honestTasteLine`.

**A2.** The closing question's named wrong answers hear their own reason. `teachbackGrade`/`targetFor` now carry `wrongAnswers`, and `answerAt` keeps `wrongNamed`, so `namedReasonOf` says the reason.

**A3.** A miss turn at the closing question is never empty. `breakL2` no longer breaks a help turn there; when the turn is over budget, `closingHelpFit` ends it on the invitation.

**D1.** A follow-up card is said over its own board. Where `switchFits` says the help's board and the card's do not fit in one turn, `helpStay` splits them.

**Gate fixes.**
- say.js: no short ask right after an invitation turn (`askNot`).
- help.js `goOnPlain`: uses helpJoint's `rotationPick` and records which form it said.

**Tests**, each through the whole gated list:
- `tests/r8-d40-056a.test.mjs`: the d39 tb* drives, 8 A1 walks, and A3 with a long `simpler` in a temporary script folder.
- `tests/r8-d40-056d.test.mjs`: reread-1 and reread-3.

The 74 test files that name changed functions pass, and `tsc -b` passes.

## Red list (before → after)
- tbBahar 58 capBeforeOwnReason → 0
- s2-rem-sayalt 44 boardChange → 0
- pw-own-3 38 shortAskKind → 0
- jointRotation on pw-own-give 40, pw-step-wrong 44, s3-own-told 60, s3-step-told 58 → 0
- pw-own-give 40 spentBeforeWorkedWhy → still fires (stop 4)

All 12 d39 drive files: 69 gated flags → 62. 61 are unchanged and outside my items, named, not fixed:
- c5-ch02-t03: helpLadder, skillRemediation, keyAfterFive, helpNotOwn
- c6-ch06-t01: e2-29, s3e2-30, s3c2-*
- A bare "haan" at the closing question (tb-all, s3c2-*): cardWholeAfterTryOrYes, waitSecondNotReask

## Matrix
`check rc=0`, every gated predicate 0. Two rows changed, both only in which go-on form is said:
- steady c5-ch02-t03 72
- steering c4-ch01-t02 16

I read both with the turn before: true, boards unchanged. No pins moved.

## Stopped for main
1. **C1 clashes with gated `ownKeyNoReason`.** I built the close ("Toh poora jawab: 15 pencil ka 1/3 = 5 pencil, kyunki …"). The check flags it on pw-own-give 40 and s3-own-told 58: its d37 note B allows only the worked *reason* as help after the key. I removed the code; it is kept in scratch `d40/builder-a/c1-stop/`.
2. **D2 clashes with two gated checks.**
   - Ending on the re-ask at offtopic c4-ch01-t02 26 makes it the third turn running at one question (`questionThreeRunning`, B4).
   - Dropping the no-picture line over a written table at pw-pic-both 32 trips `pictureNoLine`.
   - Not built.
3. **tbPic 56 pictureCaption** reads the A1 turn as "a picture after a key", because the turn before opened on the last card's verdict. The check's live-question exemption needs a `card` on the row, and closing-question rows have none. Listed as STOPPED in the test.
4. **pw-own-give 40 spentBeforeWorkedWhy is the script's.** The own step's `why` and the worked `why` differ by two words. Saying the worked `why` trips `helpRepeats`; not saying it trips `spentBeforeWorkedWhy`.
5. **park, miss, then the wrap:** `waitSecondNotReask` reads the wrap's turns as a wait at the closing question. Left out of my tests.

## Least sure of
- `closingPicture` is proved on c4-ch05-t01 only.
- "…koi baat nahi. Koi baat nahi, chalo …" now occurs (unflagged).
- A and D share one commit (state.js).

## Commits
c135d9745 (code, tests); e512a9693 and the next commit (report).
