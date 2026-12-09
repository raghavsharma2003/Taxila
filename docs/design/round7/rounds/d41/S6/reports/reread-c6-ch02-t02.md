# Second read: c6-maths-ch02-t02 (c6-ch02-t02), round d41 S6

**Checks.** I read the diff 87cfc29c..505dbcb6.
- Walk (`/tmp/claude-0/s/046805458998/scratchpad/S6/rr-c6-ch02-t02/walk/`): matrix rc 0, check rc 1. The only gated rows are steering 16 `orderStays`/`partOnce` (M4), plus 12 pending.
- Checker: `--standard` and `--d32` to `--d35` exit 0. Plain and `--d36` show only the 8 M1 quick rows.
- Goodbye forms: R1 holds.

## A

**A1. The teach-back board gives the key away (the fixer's question: yes).** Steady 84 asks "Bada kaunsa hai, ya dono barabar?" over W and Z drawn as two 270° angles. They have the same opening and the same arc; only the arms differ. So "barabar" is read off the board, and 4 − 1 = 3 is never needed. The old 180°/180° board had the same fault. It is also the lesson's first reflex angle: each looks like a right-angle corner while she hears "3 quarter turn". The posing board must not draw the two openings. Something to count quarters on, such as s2's four-part circle, would do. The 270° pair can stay as the answerBoard.

**A2. Two added wrong-answer reasons say arcs differ where the board draws them identical.** `s3.c2` "angle K" says "K par arc chhota hai…", and `e3` "M" says "M par arc bada hai…". Each is said as her help (`namedReasonOf`). This is the reader's A1 back. No child walks it: steady answers "equal" at 81 and "N" at 73. These reasons must make the arcs a supposition, as the prompts now do. The K reason also ends "arc se angle chhota nahi hota", to a child who called K bigger. It must answer her own mistake.

## B

**B1. The arc mistake now splits.** The new `wrongAnswers` "L" (c2) and "M" (e3) take "L", "L bada", "L ki", "M", "M ki" and "M bada". These get `wrongNamed` ≥1 and no misconception id, so only "angle L" and "angle M" reach `rem1`. The card's own wrong answer, in its bare forms, must reach its remediation (R6).

**B2. c3's "3 baje" opens a second road to the named wrong answer "3".** "3" routes to m-longer-arms, whose `whyAlt` is "15 ko 5 se bhaag dena…". A child who says "3" because of "3 baje" (steady 82) is told about a division she never did. Say S's opening without that number, or make the help hear both roads.

**B3. The teach-back `hindi` form names the angles "pehla" and "doosra".** "pehla", "doosra" and "pehla/doosra bada" reach nothing. Name W and Z there, or have the wrong answers take these words.

**B4. The teach-back's W reason misses her mistake.** "W ki arms chhoti hain, par arms ki lambai se…" is said to a child who chose the short-armed angle, so arm length is not what misled her. She undercounted Z, and the reason must hear that.

## C

- C1. In the changed `s1.c1.hindi`, "N" reaches nothing, while "L" is named.
- C2. The s1 captions never say what the "halka kona" is (stuck 18, steady 18, offtopic 26).
- C3. At stuck 20, the new `steps[1].simpler` ends on a statement, and the walk adds "Ab tum batao…". The question could have been carried at no cost (R4).
- C4. "W" is both the hook's wicket-keeper point and the teach-back angle.
- C5. `rem1.simpler`: "ek bhi nahi ghoomti" should be "zara bhi". `teachback.simpler`: "poore chakkar se ek kam" does not say a quarter turn.

## The first reader's rows

| row | verdict | walk |
|---|---|---|
| A1 | cured in its fields; it comes back in the added reasons (A2) | steady 80 |
| B1 | cured | steady 2, 10; stuck 20 |
| B2 | cured: captions true of the tester | steering 14, stuck 18 |
| B3 | cured | — |
| B4 | cured: P 2 against Q 4 | steady 50-54, stuck 72-78 |
| B5 | cured in words; reached only by "angle L/M" (B1) | not walked |
| B6 | cured by something worse (B2) | steady 82 |
| B7 | the repeat is cured; board (A1), `hindi` (B3) | steady 84-86 |
| B8, B9 | cured | — |
| Steering 16 | the walk's (M4); its caption is true of e2's tester view | steering 16 |

Ready for a judged run: no. A1, A2 and B1-B4 stand in the way.
