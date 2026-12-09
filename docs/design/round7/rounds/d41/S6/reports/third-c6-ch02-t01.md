# Third read: c6-maths-ch02-t01 (c6-ch02-t01), round d41 S6

Diff d2ef0edd..5ff4cf91. My walk (`r3-c6-ch02-t01/walk/`): matrix 0; check 1, only steering 14 (M2); 16 pending, as the fixer's. Checker:
`--standard` 0, plain/`--d36` only the 8 M1 rows, `--all` 0. My drives are in `r3-c6-ch02-t01/drv*/`: `own6`, `own6twice`, `own6told`.

## Findings (no A, no B)
- C1. Stuck 56 (she said "line segment"): "Yeh drawing bhi waisi hi hai" is said over a compare@1 table, not a drawing. The "yeh"
  points to the card's "Socho, ek drawing mein…". The laser hint leans on worked item (b), but she still has to name the answer.
- C2. Stuck 68: "rassi ka ek kona". A rope's end is its "sira".
- C3. The yourStep `whyAlt` (`own6told` 56, off the four walks) fits a child who said 6. It repeats "har stop ki nayi taarein jodo"
  from row 48.
- C4. Steady 82: the label "10 line segment" sits on a pentagon that draws 5 sides. Only the word changed in this pass.

## Steady 85-89, "17" twice
The script does not cause it. With the own step's `wrongIfMis` gone, the walk's child gives its near miss of the key 15, which is 17
(`evals/child-sim/reactive.mjs` `nearMiss`). The second 17 is the persona's next draw.
- 86 (own `simpler` + reask: "Ek-ek karke jodo…") is the right help for an adding slip.
- 88 is the worked `simpler` ending "Ab tum batao". Both are R4's listed items (`ownStepWorkedHelp`). The words are true and lead to 15.

## The own step's "6" (`own6`, `own6twice`)
At row 48: "6 sahi nahi hai. 6 toh bus stop ki ginti hai; … A se 5, B se 4, C se 3, D se 2 aur E se 1 nayi taar: kul kitni taarein
hain?" She hears her mistake. The line is true of the held board, and the key is not given. A second 6 moves to the next help. The key
is still 15.

## Second reader's rows
| Row | Verdict | Walk |
|---|---|---|
| B1 | cured: the rope is a new way in (C2) | stuck 66-68 |
| B2 | cured: the railway is the (d) patri she missed | stuck 34-40, offtopic 39-46 |
| B3 | cured | steady 72, offtopic 62 |
| B4 | cured: a named wrong answer she hears | `own6` 48 |
| B5 | cured: no shared words (C1) | stuck 56-58 |
| C1 | cured | steady 82 |
| C2 | cured, R2 holds (not reached) | none |
| C3 | cured | offtopic 22-24 |

For the walk order (R4):
- help ending "Ab tum batao" with no question: stuck 40 and 78, offtopic 22, steady 88;
- `ownStepWorkedHelp`: steady 88;
- steering 14 (M2).

**Ready for a judged run: yes**
