# Author report, d41 S7: c7-maths-ch05-t01 (staged, class 7, linear pairs and vertically opposite angles)

The full old → new list is in `../changes/c7-ch05-t01.md`. The before-walk is at
`/tmp/claude-0/s/312180774066/scratchpad/s7/author-c7-ch05-t01/before/` and the last walk at `.../after8/`.

## Checker
| mode | before (186ddcdd) | after |
|---|---|---|
| plain | 2: {friend} with "kehta" ×2 | 0 |
| `--standard` | 52: Hindi forms 26, hooks over 20 words 6, worked openings 6, point+card fit 5, joints 4, remediation+card fit 3, {friend} 2 | 0 |
| `--d36` | 3: {friend} 2, first turn 131/60 | 0 (first turn 60/60) |

`--all` exits 0. Adding the teach-back turns on the v2.4 rules; everything they asked for is written (second wordings, reasks, captions, did, covered, wrap, three new park/return forms).

## Walk gate
- Before: 37 gated rows. The main ones were missRemediationJoint 11, questionThreeRunning 6, firstTeachLong 4 and plainNoUnhelped 4.
- After: matrix rc 0, check rc 1, with one gated row left: steady 44 returnLed. This is Question 1 below.

## Blind solve
Not done by me: S7's solver runs it. I solved every card I changed or re-numbered myself:
- s1 own step: 75. It used to ask for 105; the child now halves 150.
- s2 c2: 268 → 134 → 46.
- s2 remediation[1] card: 292 → 146 → 34.
- teach-back: 48 and 132.
- Unchanged keys: s1 e1 130, e2 80, s2 own step 58, s3 own step 108.

## Measures (Asha's turns, signs counted as words)
| child | turns | mean | over 45 | over 60 | longest |
|---|---|---|---|---|---|
| steady | 53 → 51 | 43.1 → 43.3 | 23 → 23 | 9 → 5 | 113 → 72 |
| stuck | 38 → 40 | 34.4 → 40.0 | 10 → 15 | 1 → 4 | 119 → 72 |
| offtopic | 34 → 41 | 37.3 → 39.9 | 9 → 16 | 3 → 4 | 113 → 72 |
| steering | 32 → 31 | 37.3 → 39.6 | 8 → 12 | 3 → 4 | 118 → 72 |

- The mean rose for a reason: points and their cards now share a turn, so the short "Yahan tak saaf hai?" turns went.
- Every turn over 60 words is a verdict running into a worked opening (61 to 72 words).
- Pending predicates went from 26 to 15: thenHelpOtherBoard 7, pointNoFit 6, ownStepWorkedHelp 2.

## Questions for main
1. **steady 44, returnLed (gated).** The sequence:
   - A park plus s2's first point makes the point turn D2's shape (replyPoint: the point whole, the card held).
   - A Hindi request then says the card's Hindi form.
   - After the remediation chain, the walk says the whole card again with no backTo, because it never treats the Hindi form as the card's posing.
   - I could not reach this from the script: I cut the point to 28 words and the walk still splits by design.
   - I would list it for the walk order.
2. **Plain vs `--standard` for a staged script.**
   - Any D27 field (`steps[].ask`, `quick`, `joints.afterKeyReturn` or `tiredBye`) makes the plain checker require a `quick` on every beat (isD27 && !isD29).
   - `--standard` refuses a `quick` where a pair fits.
   - So the script carries none of them, and each worked example is one told step plus the own step.
   - Once the topic is in STANDARD_STAGED, the asked steps could come in.
3. **`lines@1` has no second view and no template writes 180°.**
   - Under the live modes (`--d32` to `--d35`) the script has 45 lines. 25 of them are "author a pictureBoard". The rest are mostly reasons that state 180 over a board that does not draw it.
   - This is for ST, or a ruling.
   - For now `pictureBoard`s are on s1 e2 and the s1 remediation[0] card only, where two picture requests needed them.

## For the walk order (R4)
- A worked simpler said at the own step (ownStepWorkedHelp, steady 18 and stuck 20). It is now written to be true at both.
- A remediation's wording said as help at its follow-up card (thenHelpOtherBoard ×7).
- Help turns that end on "Ab tum batao."
- A wrap reply that hears "mushkil" by name (R1).
- tiredBye is code's fallback (stuck 79).

## Rows a cold reader should hear first
1. s1 c3's posing board is the base board, the cross at 90°. Its right-angle marks draw the key.
2. s2 e1 is now an X with its four angles named (daayein, upar, baayein, neeche); its answer board rings "daayein". Check that the names sit where the words say (steady 39–45).
3. s1's worked example: the problem over the straight patri (tester view), then the own step "150° in two" (steady 15–21, stuck 17–23).
4. s2 c2 and remediation[1] have new numbers (268 and 292) and their X boards (steady 67, 53).
5. The bridge of s1 is rewritten ("Ab poori crossing dekhenge…"), because every s1 board already draws two full lines (stuck 51).
6. "saathi" is gone. The neighbouring angle is "bagal wala" everywhere.

## Tests
These 8 files read this topic or the staged folder: r7-learner-evidence, r7-learning-day-plan, r7-games-kon, r7-learning-kit-gaps, r8-staged-eval, r8-card-stated, r8-picture-turn, r8-studio014-views. 84 tests ran, 84 passed.
