# Third read: c4-maths-ch03-t01 (c4-ch03-t01), staged, round d41 S4

Diff: 10442614b against its parent. Walk `r3-c4-ch03-t01/`: matrix rc 0, check rc 1. Gated: steering 16 only (M4). Flagged
rows are the second reader's, row for row. Checker rc 0 in plain, `--standard` and `--d36`; `--all` rc 0. Drives are in `drv/`.

## Findings

- **B1 (new; the s3 cure for B2 is worse). s3's step `simpler` ends on a sub-task the step refuses** (drives s3-koinahi and
  s3-zero, rows 52-54). The reask is spent, so the walk says the simpler and then "Ab tum batao" with no question: "…aur jo aam
  akela rahe use alag rakhte jao." The child does it and says "koi akela nahi bacha" (or "0"). That is true, it is not taken
  and she is not heard: she gets only the bare prompt again. The old simpler ended on naming 16. R3: it should end on naming
  16 from what is left over, without repeating the reask. s1's simpler leads to 1 and s2's to 7; both are fine.
- C. Drive s1-5jodiyan 12: "5 jodiyan" gets "Nahi, aisa nahi hai." The problem no longer asks for pairs, so she misread the
  question, and the told step names her 5.
- C. stepMiss forms 1 and 2 differ by one word.
- C. A picture asked at s1's step or own step still hears "Iski aur koi drawing mere paas nahi hai" (offtopic 26; drive
  s1-patanahi 16). The heap has no second view and the worked example has no `pictureBoard`. This is unchanged, and at the step
  any drawing that pairs the bangles draws its key.

## The new boards
- **s1 worked, heap 11:** dots in rows of 4, 3 and 4. No pairs, no dot set apart, no key drawn. It is up from "Ek dibbe mein 11
  chudiyan" through the step and the own step (steady 20, 22). The close is said over `[2,2,2,2,2,1]` (steady 24). The
  viewCaption is true of it.
- **e1 picture, heap 9:** rows of 4, 3 and 2. It draws no lone child and does not lean to "nahi". Its caption is true of it
  (steering 14), counting it leads to "yes", and it no longer repeats e2's caption.

## The second reader's rows

| row | verdict | walk row |
|---|---|---|
| A1 | cured | steady 20; drive s1-5jodiyan 10 |
| B1 | cured | steady 86; drive s3-odd 48-50 |
| B2 | s1, s2 cured; s3 cured by something worse (B1) | offtopic 24; drives s2-patanahi 32, s3-koinahi 52 |
| B3 | cured, no throw | drives s1-5jodiyan 12, s2-patanahi 34 |

## For the walk order
These are unchanged: steering 16 (M4); "Ab tum batao" with the question unsaid (offtopic 26, drive s3-koinahi 52);
ownStepWorkedHelp (steady 92, steering 30); returnColdAfterVerdict (offtopic 8, steering 36).

Ready for a judged run: no (B1: `skills[2].workedExample.steps[0].simpler`)
