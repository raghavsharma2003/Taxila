# Author report: c6-maths-ch07-t05 (round d41, S6)

Script: `data/lesson-scripts-staged/c6-maths-ch07-t05.json`. Field-by-field changes: `../changes/c6-ch07-t05.md`.
Before-walk and before-checker outputs: `/tmp/claude-0/s/046805458998/scratchpad/S6/before/c6-ch07-t05/`.

## Checker (errors, before → after)
| mode | before | after |
|---|---|---|
| plain | 4 (4 bridge recaps) | 8 (all `e*.quick`, director27; see Questions) |
| `--standard` | 65 (hooks 6, fit 7, worked 6, joints 5, answerViewCaption 8, hindi 23, 019 B 6, rem fit 3, bridges 4) | **0** |
| `--d36` | 5 (bridges 4, first turn 111 > 60) | 8 (the same `quick` lines); with `--standard --d36`: **0**, T36 = 54 |
`--all` exits 0. Board errors 0, runtime 0 throughout.

## Walk gate (dry.sh)
Before: matrix rc 0, check rc **1** (firstTeachLong 4, missRemediationJoint 7, questionThreeRunning 6, vpcUnlisted 2,
replyPointCardNext 2, plainNoUnhelped 3, readerAgrees 2, pictureCaption 1, reaskSameAfterHelp 1, returnBeforeWayBack 1).
After: matrix rc 0, check rc **0**, every gated predicate 0. Pending: pointNoFit 15 → 7, repeatedAuthored 7 → 0,
reaskNoForm 7 → 0, ownStepWorkedHelp 1 → 2, thenHelpOtherBoard 1 → 2.

## Blind solve
Run by the orchestrator after the reads. I solved every card, step and worked example as I wrote it (29, all agree);
`--blind` exports 24 questions and 3 worked examples.

## Measures (teacher turns; whitespace tokens, signs counted)
| child | turns | mean | >45 | >60 | longest |
|---|---|---|---|---|---|
| steady | 48 → 47 | 41.7 → 40.7 | 21 → 18 | 11 → 3 | 88 → 68 |
| stuck | 39 → 39 | 35.8 → 35.8 | 10 → 9 | 5 → 0 | 93 → 60 |
| offtopic | 43 → 35 | 40.5 → 35.5 | 17 → 10 | 8 → 1 | 88 → 61 |
| steering | 26 → 32 | 35.9 → 36.4 | 8 → 9 | 5 → 0 | 92 → 60 |

## Read as heard (what I changed after the walks)
s1 worked said "Poori deewar … 11/11" twice running: step cut. s2 worked told results its own step said again: one told
step without numbers. s3 own step repeated 1 1/6: re-posed on 7/6. Worked `simpler`s were future-tense at the own step;
remediation `simpler`/`sayAlt` named the remediation's strips over the follow-up card's board: both made true on both
paths (R4's exception). Told answers now name what was asked. Two cards got new numbers (changes file). Own remediation
boards checked in `held`: drawn under each say.

## Questions
1. **Plain/`--d36` vs `--standard` on `quick` (check.mjs `d27Errors` vs `d29Errors`).** Asked worked steps (needed for
   Learning 017 A.4, "one told step at most before the first question", and present in t03) switch on `isD27`; outside
   `STANDARD_STAGED`, director27 then demands `explain[].quick` on all 8 beats, while `--standard` (017 B.1) refuses a
   `quick` on a beat that fits, and all 8 fit. Rows: s1 e1, e2; s2 e1–e3; s3 e1–e3. t03 passes only by its listing in
   `STANDARD_STAGED`. I would add `c6-maths-ch07-t05` to `STANDARD_STAGED` at the merge (main's file), as was done for t03;
   then all three modes are 0 (verified with `--standard --d36`). I did not add `quick`s.

## For the walk order (R4)
- ownStepWorkedHelp: stuck 24, offtopic 18 (worked `simpler` at the own step; now true there).
- thenHelpOtherBoard: steering 18, 22 (remediation wordings at the follow-up card; now true there).
- pointNoFit: steady 64, stuck 4/46, steering 4/44, offtopic 32/50 (an aside reply or start line before a point; the
  point ends on a check-in).

## Rows a cold reader should hear first (walk4)
steady 4, 46, 54, 72 (the four remediation turns); steady 68, 70 (verdict-point-card, 58 and 62 words); steady 76 (s3
worked opening, 68 words); steady 40 (s2 worked step and own step); stuck 24; steering 18–22; steady 90 (teach-back,
wrap). Note: `tests/r8-picture-turn.test.mjs` test 41 fails on c6-ch02's script (another author's), not this one.
