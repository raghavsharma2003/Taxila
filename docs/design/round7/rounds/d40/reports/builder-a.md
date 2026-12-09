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

## Second pass (on main/d40, after RULINGS.md)
**Merge.** My two tests read the drives from d39's old folder; builder G moved them to `evals/hybrid-side-by-side/drives/<topic>/`. I repointed them. With that, 056a, 056d, 056b and 056g pass, and `tsc -b` passes.

**R1, R2.** The tests now say in comments that C1 and D2 are withdrawn; they assert neither. The jointRotation and shortAskKind fixes are kept.

**R3.** `question-run.js closingTurnOf(kind, kinds)` is one reading of "her turn asked the closing question and left it open". `state.js closingOpen` uses it, and `pictureCaption` (d28-predicates) now exempts it. Pinned both ways:
- tbPic 56 reads clean.
- The same picture turn after the told answer ("Iska jawab hai …, kyunki …") is still flagged.

**R5: the predicate's side.** The walk says no closing question in the wrap (r5-park-miss 60 to 64). `waitAt` (d37b) walked back through the return and the wrap's turns to the invitation at 58, and read the goodbye as the closing question's wait two. Now a wrap turn is no wait turn, and a wait does not run through it. A wrap turn is one at no question that stands for none (read by question-run.js's `atQuestionOf` and its stand-ins) and holds a wrap part. My first form, every turn at no question, broke 054b item 7, 055gate Q4 and 055gate W5: a wait's own told answer ends on its check-in, at no question. All three are green again. Pinned both ways: the wrap's turns read clean; the closing question's own wait two saying the prompt whole is still flagged.

**R6, A4.** A bare yes or a try-first at the open closing question now gets 054 B's wait, through the same functions as a card:
- `waitOf` counts it at the closing question.
- `step()` hands waits one and two to `teachback()` as the question again, with no verdict. Wait three is a give-up (help ending on the question). Wait four is the told answer (`closingHelpPlan`, `waitCap`).
- `yourTurnPass` reads the walk's rendered question.
- say.js's authored end puts the card's own forms in the question's place: `tryFirstLead`, the `missAgainAsk` short ask, and the `waitReask`.

`goOnNoTeach` now counts the closing question said as a question said, as a card is (TEACH, d37a). A predicate change for main: without it the same three turns flag at the closing question and pass at a card. Pinned: three turns where one is no question still flag.

Cases (tests/r8-d40-056a): a4-yes4, a4-try, r5-park-miss. KNOWN-RED's tb-all, s3c2-750, s3c2-pn, c3seven and c3nine go green.

**B's "7/10" (c5-maths-ch02-t02): the script's, for a fixer.** Its teach-back `simpler` lists "7/10 ya 7/12" and so names the key over the question board; `teachbackKeyBoard` fires on it (probe row 62). The walk says the authored easier wording as at a card.

**KNOWN-RED.** 68 entries before, 52 after. I removed 16:
- 15 for items this round built: tb-all ×2, tbBahar, pw-own-3, jointRotation ×4, s2-rem-sayalt, c3nine, c3seven, s3c2-750 ×2, s3c2-pn ×2.
- pw-own-give spentBeforeWorkedWhy, which went green when fixer-r4 fixed the script (f2e6a4a51). 056d's named list is empty, with the reason in a comment.

R7's entries stay.

**Matrix (after2).** `matrix rc=0`, `check rc=0`, every gated predicate 0. After the R5 narrowing I re-checked the same run with the final predicates and KNOWN-RED: check rc=0, none stale. Children's rows changed against before/m, each read with the turn before:
- c4-ch05-t01 steady 72: fixer-r4's script (worked why "rakhne se").
- c5-ch02-t03 steady 72 and c4-ch01-t02 steering 16: the go-on form, from my first pass.
- c6-ch06-t01 steady 102: builder B's ackLiked.

This pass changed no child's row.

**Least sure:** the TEACH change in goOnNoTeach.
