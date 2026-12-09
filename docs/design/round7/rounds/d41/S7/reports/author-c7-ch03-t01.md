# Author report: c7-ch03-t01 (c7-maths-ch03-t01), round d41 S7

Fields changed, old → new, grouped by kind: `../changes/c7-ch03-t01.md`. Before-walk and after-walk: `/tmp/claude-0/s/312180774066/scratchpad/s7/author-c7-ch03-t01/before/` and `.../after/`.

## Checker (error lines)
| mode | before | after |
|---|---|---|
| plain | 1 (plural "0.07s") | 0 |
| --standard | 52: Hindi forms 25, hook and fit 9, worked openings 6, answerViewCaption 4, joints 4, remediations over 49 3, plural 1 | 0 |
| --d36 | 2 (plural; first turn 95 > 60) | 0 (first turn 60/60) |

`check.mjs --all` exits 0. P lines (informational) went from 13 to 26, because each new whyShort repeats its why's values.

What I added:
- the teach-back and the wrap (R1 forms) and the live joints;
- on every card: hindi, reask, did, whyShort, whyAlt and captions.

What I changed:
- points and hooks cut to fit;
- each worked example is now one told step, then the child's own step;
- one word per idea: hisse, patti, tenths, rangeen, fraction;
- help is said as statements, and no help is the answer less one step;
- worked boards no longer draw the answer to the child's own step.

## Walk gate
- Before: 38 gated rows, the largest missRemediationJoint 8, plainNoUnhelped 8, questionThreeRunning 5 and firstTeachLong 4.
- After: matrix rc 0, check rc 1. One gated row is left, offtopic 28 replyPointCardNext (Question 2).

## Blind solve
S7's solver will do it. I solved each card I changed: s1 c2 1.4 m; s2 c1 10 baar; s3 e1 1.3 m; s3 e2 0.09 m; the own steps 3.4 cm, 0.47 and 2.07 m; the teach-back 75 cm. The only key that changed is s2 c1, "10" → "10 baar".

## Measures (teacher turns, signs counted as words)
| child | mean | >45 | >60 | longest |
|---|---|---|---|---|
| steady | 40.5 → 41.9 | 22 → 21 | 7 → 3 | 82 → 73 |
| stuck | 35.9 → 35.6 | 13 → 12 | 6 → 3 | 86 → 72 |
| offtopic | 39.1 → 39.3 | 15 → 14 | 6 → 2 | 82 → 72 |
| steering | 39.3 → 39.1 | 10 → 13 | 6 → 2 | 88 → 73 |

Pending predicates went from 36 to 17:

| predicate | before | after |
|---|---|---|
| reaskNoForm | 10 | 0 |
| repeatedAuthored | 6 | 0 |
| vpcWhole | 6 | 0 |
| pointNoFit | 10 | 7 |
| thenHelpOtherBoard | 2 | 5 |
| returnColdAfterVerdict | 2 | 3 |
| ownStepWorkedHelp | 0 | 2 |

## Questions for main
1. **Plain against --standard.**
   - In plain mode, `d27Errors` wants a quick question on every beat once a worked step is asked or afterKeyReturn or tiredBye is set. `--standard` refuses a quick question on a beat that fits. Only a script in STANDARD_STAGED escapes this.
   - I wrote no asked steps and left out those two joints.
   - I would add the topic to STANDARD_STAGED, then add asked steps.
2. **offtopic 28 replyPointCardNext.**
   - After the aside reply's split point (D2), the reactive child asks for a picture. The walk says the beat's caption, then the card. "caption" is not in BEFORE_HELD_CARD.
   - The base script fired this predicate twice. Every board needs a caption, so I left it to the walk order.
3. **compare@1 cannot show a worked value.**
   - A mark that `add`s a value is refused, and an answer board must be its posing board.
   - So "1.4 m" and "54 paise" are said over boards that do not draw them (the P lines). This is for SK and ST.

## For the walk order
- thenHelpOtherBoard: steady 8, steering 16.
- ownStepWorkedHelp: stuck 26, steering 58.
- returnColdAfterVerdict: offtopic 34, steady 66.
- Go-on lines stacked: stuck 36.

## Tests
30 staged-reading test files pass. `tests/r8-d40-056a.test.mjs` also fails at the base, because the d39 drive file it reads is missing. No test pins this script.

Boards changed (R5):
- the s1 worked board, shade 4 → 0;
- the s2 worked board, now "47 khaane";
- the s3 worked board, now "1 m / 100 cm";
- the s2 and s3 own-step answer boards, removed;
- the s1 c2 boards say "hisse";
- the teach-back has compare@1 boards.

## Rows a cold reader should hear first
- steady 2: the first turn, 54 words.
- steady 14, 38, 76: worked openings after the full why, 63, 73 and 65 words.
- steady 34: 60 words.
- offtopic 54: 72 words.
- stuck 6, 8, 12: three help wordings at s1 e1.
- steady 92–100: the teach-back and the wrap.
