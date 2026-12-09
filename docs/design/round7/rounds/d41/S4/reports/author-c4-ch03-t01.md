# Author report: c4-maths-ch03-t01 (c4-ch03-t01), round d41 S4

Changes: `S4/changes/c4-ch03-t01.md`. Walks: scratch `before-c4-ch03-t01/`, `a-c4-ch03-t01/after3/`.

## Checker (error lines)
| mode | before | after |
|---|---|---|
| plain | 0 | 0 |
| --standard | 50: hindi 24, hooks 9, worked 6, point fit 5, joints 4, remediation fit 2 | 0 |
| --d36 | 1 (first turn 90 > 60) | 0 (60: start 4 + hook 15 + point 25 + card 16) |

`--all` exits 0. 9 P lines (never errors) left.

## Walk gate
matrix rc 0, check rc 1 (before: 1). Gated lines 29 → 21, each needing a field v2.3 cannot carry, or the walk's:
- missRemediationJoint ×11: needs `joints.beforeRemediation`; the checker refuses it at v2.3 ("not a joint kind").
- readerAgrees, reaskSameAfterHelp (steady 98, 100): no `teachback`; code's fallback.
- plainNoUnhelped (steering 12, 56; stuck 32): needs `whyAlt`/`pointAlt` (v2.4).
- Walk's (R4): requestAnswered stuck 42, offtopic 36 (ownStepWorkedHelp); requestHelped stuck 48; keyCheckinBareCard steering 14;
  offtopic 26 pictureCaption, pictureDrawn (picture request at e3 carried into the worked problem).
Pending 66 → 50 (reaskNoForm 22 → 16, repeatedAuthored 15 → 10, pointNoFit 13 → 10, vpcWhole 2 → 0).

## Beyond the checker
- Two remediations told a routing card's key (s2 rem0 "36 even hai"; s3 rem0 "5 + 3 even hai", its then-card naming c2's
  key 7): new numbers (38; kanche 3 + 1; laddoo 9 + 3).
- Seven help wordings ended on a sub-task the card refuses (R3): now on what the card asks.
- s2 bridge recapped the child: now a present fact (R2).
- s1's close's reason shared the told step's words and went unsaid: reworded.

## Blind solve
blind solve: by the session after the last change.

## Measures (teacher words per turn; before → after)
| child | mean | > 45 | > 60 | longest |
|---|---|---|---|---|
| steady | 41.5 → 40.3 | 23 → 26 | 10 → 6 | 75 → 67 |
| stuck | 36.2 → 32.1 | 12 → 10 | 3 → 1 | 79 → 65 |
| offtopic | 36.8 → 32.9 | 13 → 10 | 5 → 1 | 73 → 66 |
| steering | 41.7 → 39.0 | 17 → 15 | 7 → 3 | 79 → 68 |

## Tests
A test pins this script's old state (named, not edited): `tests/r8-director27-043.test.mjs` "a staged script without the
fields is a compile hole" asserts c4-maths-ch03-t01 has the stepMiss hole; the checker now requires `joints.stepMiss`.
15 other test files reading it pass.

## Questions for main
1. **Worked examples: plain vs --standard.** Learning 017 A.4 allows one told step of 10 words before the first question; the
   live way past it is an asked step (`steps[].ask`). An asked step turns on director27 (`isD27`) in the plain mode, which then
   demands a quick question on every beat (8 errors), while --standard refuses one where point and card fit. I used one told
   step of ≤ 10 words and moved the second step into the own step. I would add each passed topic to `STANDARD_STAGED`, then ask a step.
2. **The gate needs v2.4.** A `teachback` makes the checker read the script as v2.4: about 100 more fields (wrap, covered,
   second wordings, seam joints, reasks, viewCaptions, did). I would take the batch to v2.4 in a second author pass, on the model
   of c4-maths-ch06-t01.

## For the walk order
The R4 rows above, and the fallback teach-back grading a reason "wrong" (steady 98).

## A cold reader should hear first
steady 4 (first turn), 28 (s1 worked), 54 (s2 rem0, 38), 68 (s2 worked), 78 (s2 bridge), 90 (s3 worked); s3 rem0's kanche
(steady 80 in `after2`).
