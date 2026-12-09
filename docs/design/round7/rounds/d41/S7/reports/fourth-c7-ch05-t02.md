# Fourth read, d41 S7: c7-ch05-t02 (fixer3 ddcc6c9d2)

**Evidence.**
- Walk: `/tmp/claude-0/s/312180774066/scratchpad/s7/r4-c7-ch05-t02/walk/`. matrix rc 0, check rc 1. The only gated rows are steering 16 and 18 (M4).
- Drives: `…/r4-c7-ch05-t02/drv/` and `…/drv2/`, cited as `drive:row`.

**Checker.**
- All seven member modes fail only on "no second view" at the four M8 cards.
- The real `--standard` passes, and `--all` exits 0.

## B
- **B1. s2 e1 `pointAlt` at the point's check-in (drv2 s2e1-point-nahi:20).**
  - After an aside, the point ends on "Yeh hissa saaf hua?". She says "nahi samajh aaya".
  - The point's other wording (`help.js`: pointAlt comes first) is now the wall sentence, and then the card.
  - It no longer says what perpendicular is, and in the same breath it hands her one of the three angles the card asks about.
  - At the card it is cured (stuck 62, steering 42).
  - It must be true on both paths (R4's exception): it must say the point by the wall and not repeat row 60's naming frame.
- **B2. s3 remediation[0] `simpler` (s3rem0-miss:54). Cured by something worse.**
  - At :52 she has just heard the sayAlt: "Mode hue kaagaz ka kona bhi ek tester hai; use bhi crossing ke saath ghuma kar milate hain."
  - At :54 she hears the same folded-paper corner turned on the crossing again.
  - It ends "kaagaz ke kone jitna", so it never reaches her "haan" (60°).
  - It must take another way in that reaches 60° against the corner's 90°.
- **B3. s3 remediation[1] `simpler` (s3rem1-miss:56). No better.**
  - It no longer uses :54's frame.
  - But "dono naap ka farak nikaalo; farak bilkul na bache tabhi lines parallel hain" is the say's rule (:50) plus the hint's "7 cm mein se 6.8 cm ghatao" (:52), reworded.
  - It also tells her to measure with a ruler two gaps the card already gives.
  - It must reach her "1 cm": what is left from 6.8 to 7, by another way than subtracting.

## C
- **s2st0-hindi:26.** The clock step's Hindi form says no number. "Ghante wale nishaan" stands for the 12, and 360° is still unsaid. R10 asks for the numbers in the asking turn; "12" costs one word.
- **s2 e1 help, card path (stuck 62→64).** The pointAlt and the simpler both reach the same neighbour angle. The opposite angle is first heard in the told reason.

## The third reader's rows
| row | verdict | where |
|---|---|---|
| B1 | cured at the card; worse at the point's check-in (B1 above) | stuck 62, steering 42; drv2 s2e1-point-nahi:20 |
| B2 | cured by something worse (B2) | s3rem0-miss:52–54 |
| B3 | cured of the frame; no better (B3) | s3rem1-miss:54–56 |
| C steady 46 | cured: 12 is said once | steady 46 |
| other C | left, as main asked | — |

## For the walk order
- "Ab tum batao" with the question unsaid: s3rem0-miss:52 and s3rem1-miss:54.
- thenHelpOtherBoard: stuck 40 and 42.

Ready for a judged run: no. B1–B3 stand; each is one help wording (s2 e1 pointAlt, s3 remediation[0].simpler, s3 remediation[1].simpler).
