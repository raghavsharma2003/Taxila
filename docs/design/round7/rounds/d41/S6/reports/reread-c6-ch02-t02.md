# Second read: c6-maths-ch02-t02 (c6-ch02-t02), round d41 S6

I read the fixer's diff (87cfc29c..505dbcb6). My walk is `/tmp/claude-0/s/046805458998/scratchpad/S6/rr-c6-ch02-t02/walk/`. Matrix rc 0, check rc 1. The only gated rows are steering 16 `orderStays` and `partOnce` (M4); there are 12 pending rows, all of the reader's kinds.

Checker: `--standard`, `--d32`, `--d33`, `--d34` and `--d35` all exit 0. Plain and `--d36` exit 1, and their only rows are the 8 M1 quick rows.

Goodbye forms (R1): all three fit "theek tha", "haan" and "bore ho gaya". The thanks form fits "maza aaya" and the noting forms fit "thoda mushkil tha". This holds.

## A

**A1. The teach-back board gives the key away. This answers the fixer's question: yes.** At steady 84, the board under "Bada kaunsa hai, ya dono barabar?" draws W and Z as two 270° angles with the same opening and the same outer arc (radius 26). Only the arm length differs, so the child reads "barabar" off the board, and the counting the card asks for (4 − 1 = 3) is never needed. The old J/K board (180°/180°) had the same fault. This is also the first reflex angle in the lesson. On the screen each angle looks like a right-angle corner, while the child hears "3 quarter turn khula". The posing board must not draw the two openings; it can give her something to count quarters on instead, such as s2's four-part circle. The 270° pair can stay as the answerBoard.

**A2. Two of the added wrong-answer reasons state an arc difference that the board does not draw.**
- `s3.c2` "angle K": "K par arc chhota hai…"
- `e3` "M": "M par arc bada hai…"

Both are said as her help (help.js `namedReasonOf`) over boards whose arcs are identical. This is the reader's A1 back again. No child walks it: steady says "equal" (row 81) and "N" (row 73). These reasons must put the arcs as a supposition, the way the prompts now do. The K reason also ends "arc se angle chhota nahi hota", said to a child who called K bigger. It must answer the mistake she made.

## B

**B1. The arc mistake now goes two ways.** The new `wrongAnswers` "L" (c2) and "M" (e3) catch "L", "L bada", "L ki", "M", "M ki" and "M bada". `classifyFast` gives each of them `wrongNamed` ≥1 and no misconception id. Only "angle L" and "angle M" still reach `rem1` (m-arc-size); before the fix, the bare forms went to the model. The card's own wrong answer, in its bare forms, must reach its remediation (R6).

**B2. c3's new "3 baje" opens a second road to the named wrong answer "3".** That answer routes to m-longer-arms, and its `whyAlt` says "15 ko 5 se bhaag dena…". A child who says "3" because of "3 baje" (steady 82; steady said "one") is told about a division she never did. S's opening must be said without that number, or the help must hear both roads.

**B3. The teach-back `hindi` says "pehla" and "doosra" for the two angles.** "pehla", "doosra", "pehla bada" and "doosra bada" reach nothing. That `hindi` form must name W and Z, or the wrong answers must take these words.

**B4. The teach-back's "angle W" reason does not fit her mistake.** It says "W ki arms chhoti hain, par arms ki lambai se…", but a child who picks the angle with the shorter arms did not lean on arm length. She undercounted Z, and the reason must hear that.

## C

- C1. `s1.c1.hindi` was changed. In its answers, "N" reaches nothing, while "L" is named.
- C2. The s1 captions say "halka kona rakha hai" (stuck 18, steady 18, offtopic 26) but never say what that corner is. s2 says "kitaab ke kone jaisa".
- C3. At stuck 20, the new `steps[1].simpler` ends on a statement, and the walk adds "Ab tum batao, main sun rahi hoon". Carrying the question was free (R4's exception).
- C4. "W" is the wicket-keeper's point in the hook (steady 2) and is also the teach-back's angle.
- C5. In `rem1.simpler`, "arms ek bhi nahi ghoomti" should read "zara bhi". In `teachback.simpler`, "poore chakkar se ek kam" does not say one of what.

## The first reader's rows

| row | verdict | walk |
|---|---|---|
| A1 | cured in the fields it named; the added reasons say it again (A2) | steady 80 |
| B1 | cured | steady 2, 10; stuck 20 (C3) |
| B2 | cured: each caption is true of the tester view | steering 14, stuck 18, steady 18, offtopic 26 |
| B3 | cured: no `hi` field says "kona" for the vertex | — |
| B4 | cured: P 2 against Q 4 | steady 50-54, stuck 72-78 |
| B5 | cured in words; now reached only by "angle L/M" (B1) | not walked |
| B6 | cured by something worse: a new road to "3" (B2) | steady 82 |
| B7 | e2's fact is no longer repeated; the board gives the key (A1); the `hindi` form has unreached answers (B3) | steady 84-86 |
| B8 | cured | — |
| B9 | cured | — |
| Steering 16 (M4) | agreed as the walk's; the new caption is true of e2's tester view | steering 16 |

Ready for a judged run: no. A1, A2 and B1-B4 stand in the way.
