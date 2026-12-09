# Author report, d41 S7: c7-ch05-t01 (c7-maths-ch05-t01, staged)

The old → new list is in `../changes/c7-ch05-t01.md`. Before-walk: `/tmp/claude-0/s/312180774066/scratchpad/s7/author-c7-ch05-t01/before/`. Last walk: `.../after8/`.

## Checker
| mode | before | after |
|---|---|---|
| plain | 2 ({friend} "kehta") | 0 |
| `--standard` | 52 (Hindi forms 26, hooks 6, worked openings 6, point fit 5, joints 4, remediation fit 3, friend 2) | 0 |
| `--d36` | 3 (friend 2, first turn 131/60) | 0 (60/60) |

- `--all` exits 0.
- The teach-back brings in the v2.4 fields, and all of them are written.

## Walk gate
- Before: 37 gated rows (missRemediationJoint 11, questionThreeRunning 6, firstTeachLong 4, plainNoUnhelped 4, and others).
- After: matrix rc 0, check rc 1, with one row left: steady 44 returnLed. This is Question 1.

## Blind solve
S7's solver does it. I solved every card I changed myself:
- s1 own step: 75. It was 105; the child now halves 150.
- s2 c2: 268 → 46.
- s2 remediation[1] card: 292 → 34.
- teach-back: 48 and 132.

## Measures (signs counted)
| child | mean | >45 | >60 | longest |
|---|---|---|---|---|
| steady | 43.1 → 43.3 | 23 → 23 | 9 → 5 | 113 → 72 |
| stuck | 34.4 → 40.0 | 10 → 15 | 1 → 4 | 119 → 72 |
| offtopic | 37.3 → 39.9 | 9 → 16 | 3 → 4 | 113 → 72 |
| steering | 37.3 → 39.6 | 8 → 12 | 3 → 4 | 118 → 72 |

- Points now share a turn with their cards, so the short check-in turns went.
- Every turn over 60 words is a verdict running into a worked opening.
- Pending predicates went from 26 to 15: thenHelpOtherBoard 7, pointNoFit 6, ownStepWorkedHelp 2.

## Questions for main
1. **steady 44 returnLed (gated).** I could not cure this from the script: cutting the point did not change it, because the walk splits by design. I would list it for the walk order.
   - A park plus s2's first point gives D2's split.
   - A Hindi request then says only the card's Hindi form.
   - After the remediation chain the walk returns with the whole card and no backTo.
2. **Plain vs `--standard`.**
   - Any D27 field (`steps[].ask`, `quick`, `afterKeyReturn`, `tiredBye`) makes the plain checker demand a `quick` on every beat.
   - `--standard` refuses a `quick` where a pair fits.
   - So the script has none of them, and each worked example is one told step plus the own step.
3. **`lines@1` has no second view and nothing writes 180°.**
   - Under `--d32` to `--d35` there are 45 lines, mostly "author a pictureBoard" and reasons that state 180 off-board.
   - This needs ST or a ruling.

## For the walk order (R4)
- ownStepWorkedHelp (steady 18, stuck 20). The worked simpler is now true at both stages.
- thenHelpOtherBoard ×7.
- "Ab tum batao." endings.
- A wrap reply that hears "mushkil" (R1).
- tiredBye is code's fallback.

## Hear first
1. s1 c3 keeps the base board, the 90° cross. Its square corner marks show the key.
2. s2 e1 is now a named X (daayein, upar, baayein, neeche) with "daayein" ringed on the answer board (steady 39–45).
3. s1's worked example: the straight patri (tester view), then "150° in two" (steady 15–21).
4. New numbers and boards for s2 c2 and remediation[1] (steady 53, 67).
5. s1's bridge is rewritten, because every s1 board already draws two full lines.
6. "saathi" is gone; the neighbouring angle is "bagal wala" everywhere.

## Tests
These 8 files read this topic or the staged folder: r7-learner-evidence, r7-learning-day-plan, r7-games-kon, r7-learning-kit-gaps, r8-staged-eval, r8-card-stated, r8-picture-turn, r8-studio014-views. 84 tests ran, 84 passed.
