# Author report: c7-ch03-t01 (c7-maths-ch03-t01), round d41 S7

Script: `data/lesson-scripts-staged/c7-maths-ch03-t01.json`. Field list, old → new by kind: `../changes/c7-ch03-t01.md`.
Before-walk: `/tmp/claude-0/s/312180774066/scratchpad/s7/author-c7-ch03-t01/before/`; after: `.../author-c7-ch03-t01/after/`.

## Checker (error lines)
| mode | before | after |
|---|---|---|
| plain | 1 (plural "0.07s") | 0 |
| --standard | 52: Hindi form 25, hook/fit 9, worked opening 6, answerViewCaption 4, joints 4, remediation over 49 3, plural 1 | 0 |
| --d36 | 2 (plural; first turn 95 > 60) | 0 (first turn 60/60) |

`check.mjs --all` exits 0. P lines (card reasons over compare boards, informational) 13 → 26: each new whyShort repeats its why's values, and a compare mark may not `add` a value.

Added to today's standard: teach-back and wrap (R1 forms), the joints the live lessons carry, and per card hindi, reask, did, whyShort, whyAlt, captions. Explain points cut to fit, and worked examples made one told step and the child's own step. One word per idea (hisse, patti, tenths, rangeen, fraction). Help wordings are statements and none is the answer less one step. Worked boards no longer draw the own step's answer.

## Walk gate
Before: matrix 0, check 1, 38 gated rows (missRemediationJoint 8, plainNoUnhelped 8, questionThreeRunning 5, firstTeachLong 4, others).
After: matrix 0, check 1, one gated row: offtopic 28 replyPointCardNext (Question 2).

## Blind solve
S7's solver does it (AGENTS.md). I solved every card I changed:
- s1 c2: 1.4 m
- s2 c1: 10 baar
- s3 e1: 1.3 m
- s3 e2: 0.09 m
- own steps: 3.4 cm, 0.47, 2.07 m
- teach-back: 150 − 75 = 75 cm

No key changed except s2 c1, which is "10" → "10 baar" (the same answer).

## Measures (teacher turns, signs counted as words)
| child | mean before → after | >45 | >60 | longest |
|---|---|---|---|---|
| steady | 40.5 → 41.9 | 22 → 21 | 7 → 3 | 82 → 73 |
| stuck | 35.9 → 35.6 | 13 → 12 | 6 → 3 | 86 → 72 |
| offtopic | 39.1 → 39.3 | 15 → 14 | 6 → 2 | 82 → 72 |
| steering | 39.3 → 39.1 | 10 → 13 | 6 → 2 | 88 → 73 |

Pending predicates: 36 → 17. pointNoFit 10 → 7, reaskNoForm 10 → 0, repeatedAuthored 6 → 0, vpcWhole 6 → 0, thenHelpOtherBoard 2 → 5, returnColdAfterVerdict 2 → 3, ownStepWorkedHelp 0 → 2.

## Questions for main
1. **Plain mode against --standard.** The plain checker (`d27Errors`) asks for a quick question on every beat once a worked step is asked or `afterKeyReturn`/`tiredBye` is set. `--standard` refuses a quick question on a beat that fits. Only STANDARD_STAGED escapes this.
   - What I did: worked examples have one told step of 10 words or fewer, then the own step. No asked steps. No afterKeyReturn or tiredBye.
   - What I would do: add c7-maths-ch03-t01 to STANDARD_STAGED (main's file, as for the three d39 scripts). Then give each worked example an asked step.
2. **offtopic 28 replyPointCardNext (gated).** After the aside reply's split point (D2), the reactive child asks for a picture. The walk says the beat's caption, then the card. `BEFORE_HELD_CARD` has no "caption". The same predicate fired twice on the base script. The row moves wherever the aside lands, and every board needs a caption (d24). So I left it to the walk order.
3. **compare@1 answer boards cannot show a worked value.** A mark that `add`s a value is refused, and an answer board must be its posing board. So "1.4 m", "54 paise" and similar are said over boards that do not draw them (the P lines). A template or rule that lets the key be drawn would cure this (SK/ST).

## For the walk order
- thenHelpOtherBoard: steady 8, steering 16, and others. A sayAlt is said as help at its then-card.
- ownStepWorkedHelp: stuck 26, steering 58.
- returnColdAfterVerdict: offtopic 34, steady 66.
- Two go-on lines stacked: stuck 36.

## Tests
30 test files that read staged scripts pass. `tests/r8-d40-056a.test.mjs` fails at the base too: it reads `docs/design/round7/rounds/d39/drives/c4-ch01-t02-third-2.json`, which is not in the checkout. No test pins this script's words or counts.

Boards changed (R5): s1 worked board shade 4 → 0; s2 worked board items → "47 khaane"; s3 worked board right column → "1 m / 100 cm". The s2 and s3 own-step answer boards are gone. s1 c2 boards say "hisse". The teach-back boards are new (compare@1).

## Rows a cold reader should hear first
- steady 2: the first turn, 54 words.
- steady 14, 38 and 76: worked openings after a verdict and its reason, 63, 73 and 65 words. The full why is said, not the whyShort.
- steady 34: e3 after a right answer, 60 words.
- offtopic 54: worked opening, 72 words.
- stuck 6, 8, 12: three help wordings at s1 e1.
- steady 92–100: the teach-back, its two misses, and the wrap.
