# Author report: c5-maths-ch01-t01 (c5-ch01-t01), round d41, session S5

**Checker (error lines, before → after)**
- plain: 4 → 8. Before: 4 bridge recaps. After: all 8 are director27's "every explain beat has a quick question". The rule now applies because the script has asked steps and the standard joints, and it clashes with `--standard` (Q1).
- `--standard`: 49 → **0**. Before: 21 hindi forms, 6 hook faults, 4 point+card fits, 6 worked openings, 4 joints, 2 remediation fits, 4 bridge recaps, afterWorked.
- `--d36`: 5 → 8. After: the same 8 quick-question lines; the first turn is 60 of 60 (it was 103).
- `--all` exits 0.

**Walk gate** (`dry.sh`, final run w8): both rc 0, gated predicates 0. Before: check rc 1 with 30 gated rows (readerAgrees 5, missRemediationJoint 5, firstTeachLong 4, plainNoUnhelped 3, pictureCaption 3, others). Pending predicates: 30 → 11 (pointNoFit 6, thenHelpOtherBoard 2, ownStepWorkedHelp 2, returnColdAfterVerdict 1).

**Blind solve**: not mine (S5-2); n 0. Needing it, as new or changed keys:
- s1: worked steps[0]; the Hindi-word keys of e2, e3, c1 and c3
- s2: e1, e2, worked steps[0], c1, c2, the remediation's follow-up card, the own step
- s3: worked steps[0], c3 (new numbers)
- the teach-back (new)

**Measures** (words per turn, before → after)

| child | mean | >45 | >60 | longest |
|---|---|---|---|---|
| steady | 42.2 → 45.3 | 26 → 25 | 8 → 6 | 84 → 66 |
| stuck | 39.0 → 41.3 | 11 → 18 | 4 → 4 | 90 → 65 |
| offtopic | 38.4 → 41.7 | 12 → 19 | 3 → 8 | 84 → 67 |
| steering | 36.2 → 43.6 | 9 → 19 | 1 → 4 | 89 → 65 |

The means rose because reasons now carry the key, and the lesson now reaches a teach-back and the wrap (it had neither before). The longest turns are a verdict, reason, point and card said whole (vpcWhole, pending).

**Found beyond the checker**
- The comma cards could not be graded. The answer reader drops commas, so "723,50" was taken as 72,350 (before-walk steady 48, 68; offtopic 60). Each of those cards now asks for a group, a count or a choice, where the misconception gives a different answer.
- Routing (R6): "1,000" at 9,999 + 1 went to the remediation about reading commas. That route is gone, and the card's own help now hears the mistake. s3 c3's "Z" was not an answer the first-digit mix-up gives, so c3 has new numbers (key Y, wrongIfMis X).
- Answer boards that the key cannot mark were removed. The worked boards no longer draw the asked step's answer.

**Questions**
- Q1. Plain and `--d36` require a quick question on all 8 beats, but `--standard` refuses a quick question where the point and card fit (Learning 017 B.1). I would add `c5-maths-ch01-t01` to `STANDARD_STAGED` in `check.mjs`, as was done for c4-ch06-t01 and c6-ch07-t03. That file is main's, so I left it alone.
- Q2. With commas dropped by the answer reader, no card can test where a comma goes. If main wants such a card, the grader needs to read commas.

**For the walk order** (R4; rows from w8 unless named)
- offtopic 26: a picture request with nothing left gets the no-picture line, then "Ab tum batao." with the question unsaid.
- steady 18, stuck 18: the picture caption is followed by "Ab tum batao." with the question unsaid.
- w3 stuck 16: "drawing karke samjhao" after a key's go-on gets the next point and no picture.
- w4 steady 60 (keyWithWordingUnsaid): after two give-ups at s2 e3 the answer was told after one help wording. The w5 path no longer reaches this row.
- A reply that hears "mushkil" by name is the walk's to build (R1).

**Rows a cold reader should hear first** (steady, w8)
- 2-8: the first turn and 9,999 + 1
- 14-18: s1 worked example
- 34-38: the new comma card
- 84: s3 c3
- 86 to the end: teach-back and wrap
