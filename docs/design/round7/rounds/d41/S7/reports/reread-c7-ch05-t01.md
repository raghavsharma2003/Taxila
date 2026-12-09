# Second read, d41 S7: c7-ch05-t01 (fixer a52c77be5..73c392b8b)

- **Walk:** `/tmp/claude-0/s/312180774066/scratchpad/s7/rr-c7-ch05-t01/walk/`. Matrix rc 0, check rc 0, gated rows 0, 16 pending. Rows are `director[]` indices.
- **Checker:** passes as a member in all three modes. The real `--standard` passes, and `--all` exits 0.
- **Straight arcs:** on all 14 `straight: true` boards, every why, whyShort and whyAlt is true of the arc (180° over angles 1 and 2).
- **Goodbye forms:** they meet R1.

## A
None.

## B
- **B1, offtopic 18.** Her line is "106°" at the s1 own step, where the key is 105°.
  - Asha says the worked `simpler`: "Woh extra 30° hata do, toh dono angle ek jaise bachte hain." That now leads to 75°.
  - It is the walk's ownStepWorkedHelp, but R4's exception applies: a wording true at both steps costs nothing.
  - Fix: state the relation (bada = chhota + 30°, jod 180°) with no direction.
- **B2, steady 56, stuck 78, offtopic 60.** "Toh angle COB kitna hai?" is said over X58, whose only mark is a "?" on BOD.
  - 58° is not written either. In this lesson the "?" marks the angle asked, so the board leans to "58".
  - Fix (R5): mark COB, or put no "?" on another angle.
- **B3, R10, the Hindi forms of the new asked steps** (no child reaches them).
  - s2: "AOC ke saath AB par jo angle hai…". No 58° is said or drawn.
  - s1: "…faltu 30° hata do…". No 180° is said, and the board says "seedhi patri".
  - Fix: say the numbers the answer needs.
- **B4, steering 16 → 18.** Her lines are "ek aur picture dikhao", then "haan".
  - "Linear pair ke dono angle milkar itna hi kholte hain" is said over the held 38°/52° picture, so "itna hi" leans to "haan".
  - The next turn then says the same rule ("jod poora aadha chakkar").
  - Fix: a sayAlt true over any held board, and two different ideas in the two turns.
- **B5, stuck 64.** Her line is "40°" twice.
  - At the new 140° card, the help is the scissors sayAlt (the opposite gaps), written for the old "which is opposite" card. It is a knock-on of A1.
  - Fix: the help leads to 180° − 40°.
- **B6, stuck 58 → 60.** Her line is "upar wala".
  - The point now ends "Vertically ka matlab vertex se hai, upar-neeche se nahi."
  - The remediation then opens with the same rule: "Vertically ka matlab upar-neeche nahi…".
  - Fix: open the remediation on its own move (turning the X), or move the point's sentence to pointAlt.
- **B7, stuck 52.** afterAside[0] says "ab wapas X wale sawaalon par", right before c3. c3 now has no X.
  - Fix: a form that is true before any card.
- **B8, offtopic 38.** Her line is "mujhe cricket pasand hai", said a second time.
  - Asha says "Cricket wali baat maine likh li hai." (named in LESSONS).
  - The script's only kept form was spent at the first park (row 36).
  - Fix: let asidePark[2] say "yaad rakh…" too, so that `KEPT_PARK` (`server/brain/say.js`) takes it. It costs nothing.

## C
- **steady 16:** "Ab dono angle barabar hain" is said of 75° and 105°. It should say the parts left once the 30° is taken out.
- **steady 44:** "bagal wale sirf 90° par" is clipped.
- **stuck 38:** "Wah" comes after the walk's go-on line.
- **offtopic 32:** the c3 Hindi form's "ek hissa kitne degree" can be heard as a length.
- **stuck 18:** the tester view at the asked step does not bear on 180° − 30°.

## First reader's rows

| Row | Verdict | Walk |
|---|---|---|
| A1 | Cured (see B5) | stuck 60–66, steady 50–54 |
| A2 | Cured (see B7) | steady 24 |
| B1 | Cured (see C, steady 16) | steady 16–20 |
| B2, B4, B6, B7, B8, B12, B15 | Cured | steady 4, 80, 14; offtopic 74 |
| B3 | Not cured in one field: s3 remediation[0].simpler hi "Ek line share karne wala angle" | — |
| B5 | Cured by something worse: B6 | stuck 58–60 |
| B9 | Partly (see B4) | steering 10–18 |
| B10 | Cured (see B8) | — |
| B11 | Cured | — |
| B13 | Cured (see B3) | — |
| B14 | Cured | steady 20 |
| C rows | Cured | — |

## For the walk order (R4)
- **Help that ends with the question unsaid:** steady 8, stuck 44 and 64, steering 14.
- **Pending:** thenHelpOtherBoard ×7, ownStepWorkedHelp ×1.

**Ready for a judged run: no.** B1–B8 and the B3 field left uncured stand in the way. That is more than three B, so a third read follows the fixer's second pass.
