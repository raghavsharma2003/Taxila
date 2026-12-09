# Author report: c6-maths-ch05-t01 (round d41, S6)

Script: `data/lesson-scripts-staged/c6-maths-ch05-t01.json`. Field changes: `../changes/c6-ch05-t01.md`.
Before-walk and before-checker outputs: `/tmp/claude-0/s/046805458998/scratchpad/S6/before/c6-ch05-t01/`. After-walk:
`/tmp/claude-0/s/046805458998/scratchpad/S6/author-c6-ch05-t01/w2/`. Build and probe tools: `…/author-c6-ch05-t01/`
(`skills.py`, `build2.py`, `tools/cls.mjs`, `tools/pics.mjs`).

## Checker (errors, before → after)
| mode | before | after |
|---|---|---|
| plain | 0 | 8 (all `e*.quick`, M1) |
| `--standard` | 61 (hooks 11, fit 12, worked 8, joints 4, answerViewCaption 4, rem fit 4, hindi 23) | **0** |
| `--d36` | 1 (first turn 109 > 60) | 8 (the same `quick` rows); T36 = 59 |
| `--standard --d32` | 76 (+ told 9, rule 6 fit 6, rule 7 pictures 23, rule 10 simpler 2) | **0** |
| `--standard --d33` | 63 (+ noPicture, yourTurn joints) | **0** |
| `--standard --d34` | 67 (+ easierWords, VPC 5) | **0** |
| `--standard --d35` | 91 (+ reask 22, stated values 4, first turn) | **0** |

Boards 0 and runtime 0 in every mode. `--all` exits 0. No PICTURE_NONE entry is needed.

## Walk gate (dry.sh)
Before: matrix rc 0, check rc **1**: missRemediationJoint 9, firstTeachLong 4, plainNoUnhelped 3, replyPointCardNext 2,
readerAgrees 2, questionThreeRunning 2, pictureSame 2, and one each of teachingParts, shortAskKind, replyCheckin,
reaskSameAfterHelp, partOnce, orderStays, orderParts, longTwoPart, keyCheckinBareCard, endsOnQuestion.
After: matrix rc 0, check rc **0**, every gated predicate 0.
Pending: pointNoFit 12 → 6, reaskNoForm 9 → 0, repeatedAuthored 2 → 0, workedNoFit 1 → 0, returnColdAfterVerdict 1 → 3,
thenHelpOtherBoard 0 → 3, ownStepWorkedHelp 0 → 1.

## Blind solve
The orchestrator runs it. I solved all 30 cards, steps, own steps and the teach-back as I wrote them, and all 30 agree. I also
checked every picture's other numbers (6 and 9 → 18, 12 and 16 → 48, 20 in sevens leaves 6, and so on).

## Measures (teacher turns; whitespace tokens, signs counted)
| child | turns | mean | >45 | >60 | longest |
|---|---|---|---|---|---|
| steady | 57 → 46 | 42.7 → 43.4 | 27 → 25 | 12 → 6 | 92 → 66 |
| stuck | 38 → 37 | 34.6 → 38.5 | 8 → 13 | 4 → 4 | 98 → 65 |
| offtopic | 35 → 34 | 38.4 → 38.9 | 12 → 14 | 9 → 3 | 92 → 67 |
| steering | 31 → 27 | 36.7 → 35.2 | 9 → 9 | 4 → 3 | 97 → 65 |
The turns over 60 are each verdict + reason + point + card (61-64 words), or the worked close + afterWorked + s1 c1 (65-67 words).

## Read as heard (fixed after walk 1)
- The own step repeated the four multiples just told. Its prompt now asks only for the one after 112.
- Two hindi forms flipped polarity, so their right answer "nahi" graded as the misconception: s1 c2 and s2 rem0 then. Both reworded.
  I ran every option through `classifyFast`: each card option reaches the key, an accepted form or a named wrong answer.
- `right` said "Haan, nahi bant-ta". The s1 rem1 then help ended on "write the first pair" (R3). The worked `simpler` was untrue at the
  own step. The e3 and teach-back reasons did not say the meeting number. All fixed.
- Held boards: the then-grid comes in at "Board par" (steady line 92, char 162). Every picture turn shows its pictureBoard.

## Questions
1. **s1 c3's picture draws 8, which is the key and also the prompt's given ("8 tiles").** The posing grid draws 8 too. Any honest
   drawing of the tiles shows 8, and "1, 8 ya 16" is said aloud, so I judge the picture (the same tiles, 4 rows by 2 columns) not to
   give the answer. If main reads it as drawing the key, the card goes on the M8 list: "any drawing of 8 tiles writes 8".
2. **Asked steps cannot name a wrong answer.** `scriptStepAskItem` does not read `wrongIfMis`, so a step's wrong word option ("pahade
   se", "common factor", "haan") gets no verdict from `classifyFast`. A number option reads as incorrect. I kept the step prompts'
   choices. The hindi forms offer the same words, and each right side reaches the key or an accepted form.

## For the walk order (R4; predicate rows of w2/check.txt)
- thenHelpOtherBoard: steady 8, steering 16 and 18. The rem0 `sayAlt`/`simpler` at the follow-up card; both are true there.
- ownStepWorkedHelp: stuck 36. The worked `simpler` at the own step, now true there.
- returnColdAfterVerdict: offtopic 34, steering 26, stuck 70. The old `asideReturn[0]` is said straight after a verdict.

## Tests (BRIEF-fixer's four)
57/58 pass. One test fails, and not from this script: `r8-learning-d32-lists` "D32_READY and D32_PICTURES_READY hold the same nine
topics". The lists grew with c6-maths-ch07-t05; M14 names this.

## Rows a cold reader should hear first (line numbers of w2/m/<child>-c6-ch05-t01.md)
- steady 9: the first turn.
- steady 63-80: the s1 worked example and its close.
- steady 92-98: rem1 and its grid.
- steady 149-165: the s2 worked example.
- steady 224-235: the s3 worked example.
- steady 253-263: the teach-back and wrap.
- stuck 107, 131: help at the own step and at rem1's then-card.
- offtopic 27: the e1 `whyAlt` as help.
