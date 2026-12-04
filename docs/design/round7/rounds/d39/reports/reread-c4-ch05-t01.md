# Second read, round d39: c4-maths-ch05-t01 (live)

Fixer commit: `0e2dc371d`. The walk exits 0; check-run exits 0 with gated predicates 0; path lengths are unchanged. Only steady reaches the pencil example (68 to 72), so I walked the rest with `--drive` (rows `pw-*`, `s2-*`, `s3-*`), on the current script and on the pre-fix one.

## Main's questions
**Pencil example.** Every sentence is true of the screen as held (steady 68, 70 and 72; the told step at pw-step-wrong 36). But nothing is drawn: from the problem to the own step's answer, the screen is two written lines, and pencils first appear in the close. Step 1 is on PICTURE_NONE, and no existing template draws 15 pencils ungrouped (`equal-groups` needs 2 to 6 groups; `shade-grid` stops at 10 columns, so 15 is 3×5 or 5×3). The fix traded a misleading picture for none, and under R5 no neutral one existed. The own step's picture (pw-pic-both 36) shows three groups of one, no total, with a true caption. It does not give away the 5.

**Closes.** Steady 96 and stuck 50 now say their reasons, and each works in its turn. The exception is B1.

## Findings
**B1.** s3 `workedExample.why`, s3-own-told 58. After the told own step, to "pata nahi", the reason is said alone: "Har ek par 2, yaani 4. Ab tak samajh aaya?" "Har ek" refers to nothing, and the line is just the end of the line before it. The pre-fix reason made sense on its own. It must make sense alone and still fit steady 96 (72 of 75 words).

**B2.** s2 `yourStep.simpler`, at pw-own-give 34, pw-own-clar 34, pw-own-3 38 and pw-step-wrong 38. To "pata nahi", "samajh nahi aaya" or "3" she says "Pencil ek-ek karke 3 group mein rakho… ek group gin lo." The own step's board was removed, so this is now said over the written table: she asks the child to deal out pencils that are not on the screen. It must be doable with the screen as held, or the own step needs a board to deal on.

**B3.** s2 `workedExample.simpler`, at pw-own-give 36 ("pata nahi") and pw-own-clar 36 ("hindi mein bolo"). It is said only at the own step, after the groups are settled: "…Pehle yeh tay karenge ki pencil ke group kaise banenge. Ab tum batao." The second sentence (unchanged) goes back to a step already done, and it does not lead to 5. It must be true at the own step (R4's no-cost exception applies).

**C1.** s2 `remediation[0].sayAlt` (s2-rem-sayalt 44) works, but "Uske laddoo 4 mein se ek dost ke the" is clumsy Hindi.
**C2.** Step 1 names no wrong answer for "3-3 pencil ke group". The dry reader re-asks the bare question (pw-step-wrong 34), and the step's `why` is never heard. This field did not change.

## First reader's rows
| Row | Verdict | Row |
|---|---|---|
| A1 | cured | pw-pic-both 36 |
| B1 | cured; costs B2, nothing drawn | steady 68, 70 |
| B2 | cured | stuck 36, steering 28 |
| B3 | cured | steady 88 |
| B4 | cured on both rows; worse on the told path (B1) | steady 96, stuck 50 |
| B5 | cured | steady 86, 50 |
| B6 | cured; the old form's giveUpAnswered and requestAnswered are gone | s2-rem-sayalt 44 |
| B7 | cured. `ackFits` (forms 0/1/2): "theek tha", "haan" and "bore ho gaya" YYY; "maza aaya" Y-Y; "thoda mushkil tha" -YY. Every form is true of every reply | steady 108 |
| B8 | cured: a new way in, over its own board | stuck 32 |
| C (hook, katti, park) | cured | — |

## For the walk order
- s2-rem-sayalt 44 (also pre-fix): the follow-up card "30 kele 6 thailon… 1/5 hai ya 1/6?" is said over the remediation's 5 bags; the card's board is not drawn (gated boardChange). The screen leans to 1/5.
- pw-pic-both 32: "Iski aur koi tasveer mere paas nahi hai" is said over a written table.
- A template parameter for N items in one heap, without groups.
- The told own step, then a check-in, and the close's answer never said: pw-own-give 38, s3-own-told 56. jointRotation, spentBeforeWorkedWhy and shortAskKind fire on driven rows; these are the walk's.

**Ready for a judged run: no.** B1, B2 and B3 stand in the way. All three are on driven paths, each fixable in one field.
