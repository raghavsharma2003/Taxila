# Author: c5-maths-ch05-t01 (c5-ch05-t01), d41 S5

Upgraded in place (S5-1): cards, steps and keys still match the kit; no key changed. Field changes: `../changes/c5-ch05-t01.md`.

## Checker (error counts: plain / --standard / --d36)
- **Before: 66 / 112 / 67.** 65 bare "m", one "0s"; --standard adds 25 Hindi forms, 9 hook, 2 first-turn, 6 worked-opening and 4 joint errors; --d36 a 97-word first turn.
- **After: 0 / 0 / 0.** `--all` exits 0. The first turn is now 60 words, the limit.
- Five P lines (notes) left: whys stating 1000, 9 or 15 that no board draws.

## Walk gate (scratch `…/a-c5-ch05-t01/after/`)
- matrix rc=0, check rc=1; gated rows 30 → 26.
- **missRemediationJoint, 14 rows:** steady 4/16/46/82, stuck 26/44/56/64, offtopic 4/36/58/84, steering 10/46. This is Question 1.
- **The walk's (R4):**
  - jointRotation, steering 16: the noPicture line is treated as first every time.
  - hindiSpentCold, stuck 10: a Hindi request after e1's told key.
  - teachingParts, pictureCaption and endsOnQuestion, stuck 18: the picture fallback at the worked problem.
  - plainNoUnhelped, steering 20 and stuck 42/82: help runs out because v2.3 has no second wordings.
  - readerAgrees and reaskSameAfterHelp, steady 94/96.
  - asideFrameTwice, offtopic 54: this comes from the aside data.
- **Gone:** questionThreeRunning ×6, firstTeachLong ×2, and six single rows.
- **Pending rows, 40 → 37** (pointNoFit 11→7, reaskNoForm 11→8, repeatedAuthored 13→12, thenHelpOtherBoard 2→4, vpcWhole 3→4, ownStepWorkedHelp 0→2).

## Beyond the checker
- **s1 rem0** named e1's key ("10 baar"), and the walk then went back to e1. It is now a money picture.
- **s1 c2** repeated e2's frame. It is now a curtain.
- **s2 c1's simpler** ended on a sub-task (R3).
- **s1's worked why** was dropped as repeated. It is rewritten.
- **Four points** said "Yeh rekha…" over another board. Those sentences are cut.

## Blind solve
S5 runs it (S5-2): every card, especially the three merged worked examples (s3 now pitch and Jaipur–Delhi only) and s1 e1's and c2's new prompts.

## Measures (teacher turns, before → after; turns / mean words / over 45 / over 60 / longest)
- steady: 45/39.8/17/10/78 → 49/36.4/13/7/70
- stuck: 41/36.7/9/6/84 → 44/34.6/9/3/71
- offtopic: 36/36.6/10/5/78 → 46/34.8/9/3/70
- steering: 28/31.4/5/2/82 → 28/31.8/5/1/70

## Boards (R5)
- **s1 worked boards:** step 250, with a "1 chakkar" mark at 250. The answer board shows "4 chakkar" at 1000.
- **s3 worked board:** "Cricket pitch | metre", "Jaipur se Delhi | ?".
- **s3 yourStep:** its own board is removed and its answerBoard ends "km".
- No test pins these; four staged-script tests pass (38/38).

## Questions
1. **missRemediationJoint.** It needs `joints.beforeRemediation`, which the checker refuses on v2.3. Seam kinds count only from v2.4 (teachback), and v2.4 brings the whole d22–d25 set with it. I would let the four seam joints into v2.3. The alternative is for main to rule the batch goes to v2.4.
2. **Asked worked steps.** A `steps[].ask` turns on director27 in plain mode for scripts outside STANDARD_STAGED, so every beat needs a quick question, and --standard refuses those. So each worked example has one told step of ≤10 words, which sounds terse: "Pehle 1 km: 1000 m, kyunki chakkar metre mein hai." (steady 24/60/76). I would add the batch to STANDARD_STAGED, then ask step 1 with a `told` sentence.
3. **"second".** HINDI_FORM_ENGLISH bans it although it is a unit, so s3 c1's Hindi form says "secondon".

## Rows to hear first (after-walk)
- steady 2 (first turn), 4 (money picture), 24/60/76 (told steps), 30 (s1 close), 32 (curtain), 76–80 (s3 worked), 54 (e2 point over a "2 km" line)
- stuck 22
