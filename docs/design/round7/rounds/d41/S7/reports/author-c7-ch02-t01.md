# Author report: c7-maths-ch02-t01 (c7-ch02-t01), round d41 S7

The script is rewritten whole on the live lessons' shape (39ae1da80). Every changed field is listed in
`S7/changes/c7-ch02-t01.md`. The skills, misconceptions, ladders and all keys are unchanged. The walks are at
`/tmp/claude-0/s/312180774066/scratchpad/s7/author-c7-ch02-t01/before/` and `.../after/`.

## Checker (error lines)
| mode | before | after |
|---|---|---|
| plain | 1 (bridge recap) | 7 (`quick` on every beat: M2) |
| --standard | 47: hindi 21, hooks 8, worked fit 6, remediation fit 4, joints 4, own step sum 2, first turn 1, bridge 1 | 0 |
| --d36 | 2: bridge, first turn 110 > 60 | the same 7; `--standard --d36` 0 (first turn 60/60) |

`--all` exits 0. Of the tests that read staged scripts, 460 of 461 pass. `r8-d40-056a` fails because
`d39/drives/c4-ch01-t02-third-2.json` is missing; this script does not cause it.

## Walk gate
Both runs return matrix 0 and check 1. There were 36 gated flags before (readerAgrees 7, missRemediationJoint 6,
firstTeachLong 4 and others) and 3 after. All 3 are on one row, steering 16, and the walk causes them (M1).

## Blind solve
The blind solve is not the author's job (AGENTS.md). I solved all 25 cards, steps, own steps and the teach-back myself,
and every answer matches its key. I also checked each named wrong answer (315, 670, 175, 550, 1740) against the
mistake it describes.

## Measures (engine words, signs counted)
| child | turns | mean | >45 | >60 | longest |
|---|---|---|---|---|---|
| steady | 46 → 43 | 41.1 → 42.6 | 20 → 20 | 8 → 4 | 87 → 67 |
| stuck | 35 → 35 | 36.3 → 37.9 | 12 → 14 | 3 → 1 | 93 → 62 |
| offtopic | 42 → 40 | 36.6 → 40.5 | 13 → 17 | 4 → 2 | 87 → 63 |
| steering | 29 → 31 | 35.0 → 37.4 | 8 → 12 | 4 → 2 | 91 → 63 |

The mean went up for two reasons: turns that used to be empty fallbacks now carry help, and cards the walk can say
without their point now say their own numbers (R10). Pending predicates were pointNoFit 9, repeatedAuthored 8,
reaskNoForm 4, ownStepWorkedHelp 3 and vpcWhole 2. Now they are pointNoFit 8, thenHelpOtherBoard 3,
returnColdAfterVerdict 2, reasonTwiceAuthored 1 and ownStepWorkedHelp 1.

## Questions for main
None are open. Main's rulings cover both.
- **M2: plain mode against --standard.** Asked worked steps (which --standard needs) turn on `isD27`. Plain mode then
  requires a `quick` on every beat, but --standard rejects a `quick` on a beat that fits. Under M2 and S1, S7 adds this
  topic to `STANDARD_STAGED` after the last read and the blind solve.
- **M1: steering rows 16 and 18 (orderParts, partOnce, orderDisplaced), first words "Iski aur koi tasveer mere paas
  nahi hai."** The child asks for a picture after a key and nothing is left to draw. The walk then poses e2's card
  without e2's point. help.js says it goes on "as the check-in would have", but it does not. No script field fixes
  this: the walk still drops the point when I cut it to six words.

## For the walk order
- Steering 16 (M1).
- Steering 54, stuck 52 and stuck 62: a `sayAlt` said as help at the then-card.
- Steering 44 and stuck 38: an aside return straight after a verdict.

## Rows a cold reader should hear first
- **Steady:** 2 (first turn), 10 (s1 remediation), 16–22 (worked s1), 46–54 (worked s2 into the remediation), 70–76
  (s3 e2 and worked s3), 80–84 (teach-back, wrap).
- **Stuck:** 30–34.
- **The s1 e2 and c1 cards**, which now quote the book's English ("9 less than 45"). In Hindi, "45 se 9 kam" already
  puts 45 first, so the old cards could not catch the word-order mistake. Is this right for class 7?
