# Author report: c7-ch03-t01 (round d41 S7)

Fields changed, old → new by kind: `../changes/c7-ch03-t01.md`. Walks: scratchpad `s7/author-c7-ch03-t01/before/` and `after/`.

## Checker (error lines)
- Plain: 1 → 0 (a plural, "0.07s").
- --standard: 52 → 0. Before: Hindi forms 25, hook and fit 9, worked openings 6, answerViewCaption 4, joints 4, remediations over 49 3, plural 1.
- --d36: 2 → 0. The first turn is now 60/60.
- `check.mjs --all` exits 0. P lines (informational) 13 → 26: each new whyShort repeats its why's values.

What I added:
- the teach-back and the wrap, with R1's goodbye forms;
- the live lessons' joints;
- on every card: hindi, reask, did, whyShort, whyAlt and captions.

What I changed:
- points and hooks cut to fit;
- each worked example is one told step, then the child's own step;
- one word per idea (hisse, patti, tenths, rangeen, fraction);
- help wordings are statements, and none is the answer less one step;
- the worked boards no longer draw the own step's answer.

## Walk gate
- Before: 38 gated rows.
- After: matrix 0, check 1. One gated row is left, offtopic 28 replyPointCardNext (Question 2).

## Blind solve
S7's solver does this. I solved every card I changed:
- s1 c2: 1.4 m
- s2 c1: 10 baar
- s3 e1: 1.3 m
- s3 e2: 0.09 m
- the own steps: 3.4 cm, 0.47, 2.07 m
- the teach-back: 75 cm

The only key that changed is s2 c1, from "10" to "10 baar".

## Measures (teacher turns, before → after)
| child | turns over 60 | longest |
|---|---|---|
| steady | 7 → 3 | 82 → 73 |
| stuck | 6 → 3 | 86 → 72 |
| offtopic | 6 → 2 | 82 → 72 |
| steering | 6 → 2 | 88 → 73 |

- Turns over 45 changed by about one each way. The mean is unchanged at about 40.
- Pending predicates: 36 → 17.
  - reaskNoForm, repeatedAuthored and vpcWhole went to 0.
  - pointNoFit went from 10 to 7.
  - thenHelpOtherBoard went from 2 to 5.
  - ownStepWorkedHelp went from 0 to 2.

## Questions for main
1. **The plain and --standard checkers clash.**
   - Plain: once a worked step is asked, or afterKeyReturn or tiredBye is set, every beat needs a quick question.
   - --standard: a beat that fits refuses one.
   - Only STANDARD_STAGED escapes this, so I wrote no asked steps and left out those two joints.
   - I would add the topic to STANDARD_STAGED, then add the asked steps.
2. **offtopic 28, replyPointCardNext.**
   - The point is split after the aside reply (D2). The child then asks for a picture, so the caption is said before the card. "caption" is not in BEFORE_HELD_CARD.
   - The base script fired this twice, and every board needs a caption, so this belongs to the walk.
3. **compare@1 cannot draw a worked value.** A mark's `add` is refused, and an answer board must be its posing board. So "1.4 m" or "54 paise" is said over a board that does not draw it.

## For the walk order
- thenHelpOtherBoard: steady 8, steering 16
- ownStepWorkedHelp: stuck 26
- returnColdAfterVerdict: offtopic 34, steady 66
- stacked go-on lines: stuck 36

## Tests
- Pass: 30 test files that read staged scripts.
- Fails at the base too: `tests/r8-d40-056a.test.mjs`, because a d39 drive file is missing.
- No test pins this script.

## Boards (R5)
- s1 worked board: shade 4 → 0.
- s2 worked board: now "47 khaane".
- s3 worked board: now "1 m / 100 cm".
- s2 and s3 own-step answer boards: removed.
- s1 c2 boards: say "hisse".
- Teach-back boards: new.

## Rows a cold reader should hear first
- steady 2: the first turn
- steady 14, 38 and 76: worked openings after a full why (63–73 words)
- steady 34
- offtopic 54
- stuck 6, 8 and 12: the s1 e1 help wordings
- steady 92–100: the teach-back and the wrap
