# Author report: c4-maths-ch03-t01 (c4-ch03-t01), round d41 S4 (two passes)

Changes: `S4/changes/c4-ch03-t01.md` (pass 1: the v2.3 checker; pass 2: the v2.4 fields, S4-R1). Walks in scratch:
`before-c4-ch03-t01/`, `a-c4-ch03-t01/after7/`.

## Checker (error lines)
| mode | before | after |
|---|---|---|
| plain | 0 | 0 |
| --standard | 50 (hindi 24, hooks 9, worked 6, point fit 5, joints 4, remediation fit 2) | 0 |
| --d36 | 1 (first turn 90 > 60) | 0 |

With the teach-back the checker reads the script as v2.4: about 95 more lines (second wordings, captions, reasks, did,
covered, seam joints, the chapter's one word for even/odd), all cleared. `--all` exits 0.

## Walk gate
matrix rc 0, check rc 1 (before: 1). Gated lines 29 → 4, all one row, which I judge the walk's (question 3):
steering 16 orderStays, partOnce, boardOfSaidPart, captionPart. A second picture request at e1's check-in, after e1's key
and its picture, is answered with e2's card and e2's card caption; e2's point is never said. The script has `noPicture`.
Pending 66 → 44 (reaskNoForm 19, repeatedAuthored 12, pointNoFit 6, ownStepWorkedHelp 5, twinsData 1, returnColdAfterVerdict 1).

## What changed, in short
- Pass 1: hindi forms; hooks, first turn (60) and points cut; one told step ≤ 10 words per worked example (S4-R2); joints;
  R3 help endings; two remediations off their routing cards' keys (38; kanche 3 + 1; laddoo 9 + 3); s2 bridge (R2).
- Pass 2: teachback (358 gubbare, key Even), wrap (R1 acks), covered ×3, pointAlt ×8, whyAlt on every card, sayAlt ×5,
  problemAlt ×3, reasks, viewCaptions, did ×8, seam joints with `beforeRemediation`, `noPicture`, a picture for e1's card;
  "sam/visham sankhya" out of spoken text (chapter word rule).

## Blind solve
blind solve: by the session after the last change (new: the teach-back; changed: s3 rem0's then-card, s2 worked own step).

## Measures (teacher words per turn; before → after)
| child | mean | > 45 | > 60 | longest |
|---|---|---|---|---|
| steady | 41.5 → 39.1 | 23 → 21 | 10 → 5 | 75 → 67 |
| stuck | 36.2 → 37.4 | 12 → 15 | 3 → 2 | 79 → 67 |
| offtopic | 36.8 → 38.5 | 13 → 20 | 5 → 3 | 73 → 67 |
| steering | 41.7 → 36.5 | 17 → 11 | 7 → 1 | 79 → 63 |
(stuck and offtopic now reach the teach-back and wrap.)

## Tests that pin the old state (named, not edited)
- `tests/r8-director27-043.test.mjs` "a staged script without the fields is a compile hole": wants c4-maths-ch03-t01's
  stepMiss hole; the checker now requires `joints.stepMiss`.
- `tests/r8-learning-director32.test.mjs` "021 rule 3 and 5: D33_READY holds the nine rewrites…": wants forced d33 to miss
  `joints.noPicture` here; the walk needs it.
14 other test files reading this topic or the staged folder pass.

## Questions for main
1. (sent) Worked examples: an asked step turns on director27's quick questions in plain mode, which --standard refuses;
   S4-R2 holds meanwhile.
2. (answered by S4-R1) The gate needs the v2.4 fields.
3. **Walk: a second picture request after a key moves the lesson.** steering 16: e1's pictures spent, the walk says e2's
   card caption and card, skipping e2's point, instead of a `noPicture` form and e1's check-in again. No script field cures
   it. I would have the walk say the no-picture line and stay on e1.

## For the walk order
steering 16 (above); requestAnswered-type own-step help from the worked simpler (ownStepWorkedHelp, pending ×5).

## A cold reader should hear first
steady: first turn, s1 and s2 worked examples, s2 rem0 (38), teach-back and wrap; stuck: the remediations.
