# Author report: c7-maths-ch02-t01 (c7-ch02-t01), round d41 S7

Script `data/lesson-scripts-staged/c7-maths-ch02-t01.json`, rewritten whole on the live lessons' shape (39ae1da80);
every field in `S7/changes/c7-ch02-t01.md`. Skills, misconceptions, ladders and every key kept.
Before-walk: `/tmp/claude-0/s/312180774066/scratchpad/s7/author-c7-ch02-t01/before/`; after: `.../after/`.

## Checker (error lines, by kind)
| mode | before | after |
|---|---|---|
| plain | 1 (bridge recap) | 7 (`quick` on every explain beat, director27: see Q1) |
| --standard | 47: hindi forms 21, hooks 8, worked fit 6, remediation fit 4, joints 4, own step hands the sum 2, first turn 1, bridge 1 | 0 |
| --d36 | 2: bridge, first turn 110 > 60 | 7 (the same `quick` lines); `--standard --d36` 0, first turn 60/60 |

`check.mjs --all` exits 0. Tests reading staged scripts: 460 of 461 pass; `tests/r8-d40-056a.test.mjs` fails on a
missing file (`docs/design/round7/rounds/d39/drives/c4-ch01-t02-third-2.json`), not on this script.

## Walk gate
Both rc lines: matrix 0, check 1. Gated flags: before 36 (readerAgrees 7, missRemediationJoint 6, firstTeachLong 4,
questionThreeRunning 3 and 10 kinds more), after 3, one row: steering 16 (orderParts, partOnce, and orderDisplaced at
18), the walk's (Q2).

## Blind solve
Not mine (AGENTS.md). I solved every card, step, own step and the teach-back myself (25): all agree with their keys;
each named wrong answer (315, 670, 175, 550, 1740) checked as the slip it names.

## Measures (engine words, signs counted)
| child | turns | mean | >45 | >60 | longest |
|---|---|---|---|---|---|
| steady | 46 → 43 | 41.1 → 42.6 | 20 → 20 | 8 → 4 | 87 → 67 |
| stuck | 35 → 35 | 36.3 → 37.9 | 12 → 14 | 3 → 1 | 93 → 62 |
| offtopic | 42 → 40 | 36.6 → 40.5 | 13 → 17 | 4 → 2 | 87 → 63 |
| steering | 29 → 31 | 35.0 → 37.4 | 8 → 12 | 4 → 2 | 91 → 63 |

The mean rose: the turns that were empty fallbacks before ("Achha, chalo isko saath mein dekhte hain.") now carry help,
and a card the walk can say apart from its point now says its own numbers (R10). Pending predicates: before pointNoFit
9, repeatedAuthored 8, reaskNoForm 4, ownStepWorkedHelp 3, vpcWhole 2; after pointNoFit 8, thenHelpOtherBoard 3,
returnColdAfterVerdict 2, reasonTwiceAuthored 1, ownStepWorkedHelp 1.

## Questions for main
- **Q1. Plain and --d36 cannot pass with --standard.** Once a script has asked worked steps (which --standard's A.4
  needs), `isD27` holds, and plain mode's director27 rule wants a `quick` on every explain beat; --standard
  (`isD29`) refuses a `quick` on a beat that fits. Only `STANDARD_STAGED` reconciles them. Every batch script will hit
  this. I would add c7-maths-ch02-t01 to `STANDARD_STAGED` at the merge, as main did for c6-maths-ch07-t03.
- **Q2. Steering 16: after a key, a picture with nothing left to draw, the walk goes on to e2's card without e2's
  point** ("Iski aur koi tasveer… Theek hai, ab agli baat dekhte hain. Kitaab mein '9 less than 45'…"). help.js says
  it goes on "as the check-in would have"; it does not. The point is dropped even when cut to six words (tried). I would
  list it for the walk order, not bend the script.

## For the walk order
Steering 16 (Q2); steering 54, stuck 52 and 62: a `sayAlt` said as help at the then-card (thenHelpOtherBoard); steering
44, stuck 38: an aside return straight after a verdict.

## Rows a cold reader should hear first
- steady 2 (first turn: hook, point, card), 10 (s1 remediation and its card), 16 to 22 (worked s1: asked step, told
  steps, own step), 46 to 54 (worked s2 into the must-calc remediation), 70 to 76 (s3 e2, worked s3, its close), 80 to
  84 (teach-back and wrap);
- the s1 e2 and c1 cards, which now quote the book's English ("9 less than 45"): in Hindi the order already puts 45
  first, so the old cards could not catch the word-order mix-up. Is that the right call for class 7?
- stuck 30 to 34 (own step help twice, then the key).
