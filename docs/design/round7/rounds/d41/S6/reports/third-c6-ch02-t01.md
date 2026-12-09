# Third read: c6-maths-ch02-t01 (c6-ch02-t01), round d41 S6

Diff d2ef0edd..5ff4cf91 (one commit, 5ff4cf91). My walk is `r3-c6-ch02-t01/walk/`: matrix 0, check 1, and the only gated row is steering 14
`noPictureThenBoard` (M2). The 16 pending rows are the fixer's. The checker gives `--standard` 0; plain and `--d36` give only the 8 M1
quick rows; `--all` gives 0. I made my own drives in `r3-c6-ch02-t01/drv*/`: `own6`, `own6twice`, and `own6told` (four "6" answers, then
"samajh nahi aaya" twice). Rows are given as `<child> <row>`.

## Findings (no A, no B)
- C1. Stuck 56. The child says "line segment". Asha answers: "Laser wali roshni yaad karo… Yeh drawing bhi waisi hi hai." The held
  board is compare@1 (ek taraf: dot / doosri taraf: arrow), which is a table, not a drawing. The "yeh" points back to the card's own
  "Socho, ek drawing mein…" and does not point at the screen. The hint also leans on worked item (b), which already called the laser a
  ray. That is acceptable for a hint, because she still has to name it.
- C2. Stuck 68. "Ek rassi ka ek kona…": the end of a rope is its "sira", not its "kona". One word.
- C3. The yourStep `whyAlt` is off the four walks. In `own6told` 56 it is said after the key is told: "…isliye taarein stop jitni nahi;
  har stop ki nayi taarein jodo…". It fits a child who said 6 (the fixer wrote it for her). Its second half repeats what she was told at
  `own6told` 48 ("har stop ki nayi taarein jodo").
- C4. Steady 82. The changed label "10 line segment" sits on a shape@1 pentagon that draws 5 sides. The board is unchanged apart from the
  word, and it is held only under the verdict clause (chars 0-70).

## The steady child's "17" twice (steady 85-89)
The script does not cause this. Before this pass, `wrongIfMis` "6" was what the steady child said at this step. That field is gone, so
the walk's child now gives its near miss of the key 15, which is 17 (`evals/child-sim/reactive.mjs` `wrongAnswer` → `nearMiss`). The
second "17" is the persona's next draw. What the script says in reply is sound:
- 86 is the own step's `simpler` plus the reask: "Ek-ek karke jodo… kul kitni taarein hain?" That is the right help for an adding
  slip.
- 88 is the worked problem's `simpler` said at an own step, ending "Ab tum batao": both are R4's listed walk items
  (`ownStepWorkedHelp`). Its words are true and lead to the key (R3).
- 89 is "15 line segments", then the verdict.

## The own step's "6" (re-run, `own6`, `own6twice`)
At row 48: "6 sahi nahi hai. 6 toh bus stop ki ginti hai; taar har jodi ki hoti hai, isliye har stop ki nayi taarein jodo. A se 5, B se
4, C se 3, D se 2 aur E se 1 nayi taar: kul kitni taarein hain?" She hears her own mistake, the sentence is true of what is held
(A se: 5 taar / baaki stop se: ?), and the answer is not given away. A second "6" moves to the next help rather than repeating the
why. The key, 15, still follows from the words.

## Second reader's rows
| Row | Verdict | Walk |
|---|---|---|
| B1 | cured. The rope is another way in, and it puts M and N on the hands (C2 is one word) | stuck 66-68 |
| B2 | cured. The railway picture is the same patri she just got wrong in (d), and leads to "nahi" | stuck 34-40, offtopic 39-46 |
| B3 | cured. "Chalo, ab wahin se aage badhte hain." / "Abhi padhai par wapas chalte hain." | steady 72, offtopic 62 |
| B4 | cured. A named wrong answer, and she hears it | `own6` 48, `own6twice` 48-52 |
| B5 | cured. The help and the close no longer share words (C1) | stuck 56-58 |
| C1 | cured. "10 line segment", "poori line", worked `result`s in English | steady 82 |
| C2 | cured. "Aage yahi line segment jodi-jodi karke ginenge.": a present fact first, then the next step not in the bridge's words (R2); not reached | none |
| C3 | cured. "shuru wali jagah", "aage badhti hi jaati hai" | offtopic 22-24 |

The wrap acks did not change in this pass (R1 was checked by the second reader).

For the walk order (R4):
- help that ends "Ab tum batao" with the question unsaid: stuck 40 and 78, offtopic 22, steady 88;
- `ownStepWorkedHelp`: steady 88;
- steering 14 (M2).

**Ready for a judged run: yes**
