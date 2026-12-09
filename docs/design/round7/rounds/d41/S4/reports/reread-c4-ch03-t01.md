# Second read: c4-maths-ch03-t01 (c4-ch03-t01), staged, round d41 S4

Diff heard: 1ab3c11bd to 163ba96cc. Walk: scratch `rr-c4-ch03-t01/` (matrix rc 0, check rc 1; gated: steering 16 only, the walk's
under M4). Checker 0 in all three modes; `--all` 0. Rows are my walk's turns; "drive" rows are `--drive` runs in `rr-c4-ch03-t01/drv/`.

## Findings

- **A1. s1's worked problem asks three questions, then the step a fourth** (steady 20, stuck 38): "Kitni jodiyan bani, kitni chudi
  akeli bachi, aur 11 odd hai ya even? 11 chudiyon ki jodiyan banao: kitni chudiyan akeli bachengi?" A child who answers the first
  ("5 jodiyan") is told her right count is wrong: "Sahi jawab nahi hai. 5 jodiyon mein 10 chudiyan lagi…" (drive s1-step-5, plan).
  The problem must state the task without asking it, as s2's and the live models' do; the step is the turn's only question.
- **B1. s3's problem asks the final question just before the step** (steady 86): "Jode bina batao, kul aam odd honge ya even? Pehli
  tokri ke 16 aam odd hain ya even?" Opposite keys. A child who says "odd" (right; e2 just taught it) is not heard: the step's reask
  follows (drive s3-step-odd 48-50). As A1.
- **B2. Step `simpler`s end on the question their reask repeats** (offtopic 24): "Aakhir mein gino, kitni chudiyan akeli bachi. 11
  chudiyon ki do-do ki jodiyan banane par kitni chudiyan akeli bachengi?" s2's and s3's have the same shape. The walk adds the reask
  at an asked step: the simpler should end on the doing.
- **B3. `joints.stepMiss` form 2 "Sahi jawab nahi hai."**, reachable now that steps are asked, opens on this lesson's right-answer
  opener "Sahi jawab" (steady 16, 64). The dry walk turns it into "Haan, sahi hai nahi hai" and throws (drives s1-step-5, s2-step-2).
  A miss form must not open on the right-verdict words.
- C. Drawable now with round d41's heap (scratch copies, checker 0 in all modes): s1's worked `board` as `equal-groups@1 {heap: 11,
  title: "11 chudiyan"}` with its existing [2,2,2,2,2,1] answer board (the viewCaption's "ek jodi mein 2-2 chudiyan" changes with it),
  or as the worked `pictureBoard` (offtopic 26 now hears "Iski aur koi drawing mere paas nahi hai"); e1's `pictureBoard` as
  `{heap: 9}` (the 3 × 3 grid's rows of three are not pairs, and "har khaana ek bachcha" is e2's caption again). Not drawable honestly:
  e1's answer board (a heap-9 posing board passes the checker but drops the 4 pairs the card names); s1 c1 and s3 c2 answer boards
  (`compare@1` `mark.add` is refused: "a mark is derived from the key only").
- C. Pending, new with the asked steps: reasonTwiceAuthored steady 66, 88. Steady 24-26: the worked close's "odd mein theek 1 akela
  bachta hai" is the remediation's next sentence.

Solved from words and board: s1 step 1 (5 pairs + 1); s2 step "ekai ka ank" ("7", "aakhri ank" accepted); s3 step even; e1 yes over
4 × 2; all 14 reasks true, with their numbers. Goodbye forms meet R1 (ackFits: "maza aaya" reaches form 1 only, "thoda mushkil tha"
forms 2 and 3, the rest all three).

## The first reader's rows

| row | verdict | walk row |
|---|---|---|
| A1 | cured | steady 84 |
| B1 | cured; the close is said over 4 × 2, no lone child drawn (true) | steady 4, 10; steering 12 |
| B2 | cured; combine-count draws rows of five, nothing points at pairs | steady 80 |
| B3 | cured | steady 44 |
| B4 | cured (heap 9 fits better: C) | steering 14 |
| B5 | cured | steady 54, 62 |
| B6 | cured | offtopic 6 |
| B7 | cured | script |
| B8 | cured | steady 68 |
| B9 | cured | steady 72 |
| B10 | cured | steady 6 |
| B11 | cured | stuck 36 |
| B12 | cured (unreached) | script |
| B13 | cured: reaskNoForm 19 to 0 | gate |

## For the walk order
- steering 16 (M4); steering 10 and offtopic 26: "Ab tum batao" with the question unsaid; ownStepWorkedHelp steady 92, steering 30;
  returnColdAfterVerdict offtopic 8, steering 36.
- The dry rewrite of a miss opener beginning "Sahi jawab" throws (B3's drives); live c4-maths-ch05-t01 carries the same form.

Ready for a judged run: no (A1, B1, B2, B3).
