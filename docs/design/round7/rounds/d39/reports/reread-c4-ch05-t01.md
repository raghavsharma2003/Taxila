# Second read, round d39: c4-maths-ch05-t01 (live)

The fixer made one commit, `0e2dc371d`. My walk of the current script exits 0, and check-run exits 0 with every gated predicate 0. Path lengths match the before-walk (109/71/69/59). Only steady reaches the pencil example (68 to 72). I walked the other paths with the harness's `--drive` (rows named `pw-*`, `s1-*`, `s2-*`, `s3-*`) and ran the same drives on the pre-fix script to compare.

## Main's two questions
**Pencil example.** Every sentence is true of the screen as held. That covers steady 68 and 70, the told step (pw-step-wrong 36) and the close (steady 72, three groups of 5). But nothing is drawn to look at. From the problem to the own step's answer, the screen is two written lines. The pencils first appear in the close.

Step 1 is on PICTURE_NONE, and no existing template draws 15 pencils without grouping them. `equal-groups` takes 2 to 6 groups. `shade-grid` allows at most 10 columns, so 15 cells must be 3×5 or 5×3, and either reads as groups. So the fix traded a misleading picture for no picture, and within R5 no neutral picture was possible. The own step's picture (pw-pic-both 36, pw-own-3 36) draws three groups of one dot with no total, and its caption is true. It does not give the 5 away.

**Worked closes.** Steady 96 ("kyunki har ek par 2, yaani 4") and stuck 50 ("plate par 2 tukde bache, aur poori barfi ke 5 tukde the") are both said, and in context each gives its reason. The exception is B1.

## Findings
**B1.** s3 `workedExample.why`, driven s3-own-told 58. After the told own step and the child's "pata nahi", the walk says the reason alone: "Har ek par 2, yaani 4. Ab tak samajh aaya?" "Har ek" has no referent, and the line is just the end of the line before it. The pre-fix reason ("Har bade tukde par 6 wali ke 2 chhote tukde aate hain") made sense on its own. It must make sense on its own, saying what "har ek" is, and still fit steady 96, which is now 72 of 75 words.

**B2.** s2 `yourStep.simpler`, driven pw-own-give 34, pw-own-clar 34, pw-own-3 38 and pw-step-wrong 38. The children say "pata nahi", "samajh nahi aaya" or "3". She answers: "Pencil ek-ek karke 3 group mein rakho, baari-baari. Saari khatam, toh ek group gin lo." This is now said over the written table, because the own step's 15-cell board was removed. She asks the child to deal out and count pencils that are not on the screen. It must be something the child can do with the screen as held, or the own step's help needs a board to deal on.

**B3.** s2 `workedExample.simpler`, driven pw-own-give 36 ("pata nahi"), pw-own-clar 36 ("hindi mein bolo") and pw-step-wrong 40. It is said only at the own step, after the groups are already decided: "…Pehle yeh tay karenge ki pencil ke group kaise banenge. Ab tum batao." The fixer's new first sentence is true of the board. The unchanged second sentence goes back to a decision already made, and it does not lead to 5. It must be true at the own step (R4's no-cost exception applies).

**C1.** s2 `remediation[0].sayAlt` (s2-rem-sayalt 44) works: the child then says 1/6. But "Uske laddoo 4 mein se ek dost ke the" is clumsy Hindi.
**C2.** Step 1 names no wrong answer for "3-3 pencil ke group". The dry reader reads it as nothing and repeats the bare question (pw-step-wrong 34), so the step's `why` is never heard. This field did not change.
**C3.** The worked `viewCaption` says "kul pencil likhi hain, 15", which reads oddly. No walk reaches it.

## First reader's rows
| Row | Verdict | Walk row |
|---|---|---|
| A1 picture | cured | pw-pic-both 36 |
| B1 grid leans to 5 groups | cured, but nothing is drawn now; cost B2 | steady 68, 70 |
| B2 2/1 whyAlt | cured | stuck 36, steering 28 |
| B3 pizza whyShort | cured | steady 88 |
| B4 closes lose reason | cured on both rows; worse on the told path (B1) | steady 96, stuck 50 |
| B5 rule said three times | cured | steady 86, 50 |
| B6 s2 sayAlt | cured. Its old form's gated giveUpAnswered and requestAnswered on this path are gone | s2-rem-sayalt 44 |
| B7 wrap.ack | cured. `ackFits` (forms 0/1/2): "theek tha", "haan", "bore ho gaya" Y Y Y; "maza aaya" Y - Y; "thoda mushkil tha" - Y Y. Each form is true of each reply | steady 108 |
| B8 rem[1].simpler | cured: a new way in, over its 10-piece board | stuck 32 |
| C hook, katti, park | cured (the park form matches KEPT_PARK) | — |

## For the walk order
- s2-rem-sayalt 44 (pre-fix too): the follow-up card "30 kele 6 thailon… 1/5 hai ya 1/6?" is said over the remediation's 5 bags of 7. The card's 6-bag board is planned but not drawn (gated boardChange). The screen leans to 1/5.
- pw-pic-both 32: "Iski aur koi tasveer mere paas nahi hai" is said over a written table.
- A template parameter to draw N items in one heap, without groups.
- The told own step followed by a check-in, with the close's answer never said: pw-own-give 38 to 40, s3-own-told 56 to 60.
- These gated predicates fire on driven rows and are the walk's: jointRotation, spentBeforeWorkedWhy, and shortAskKind (pw-own-3 38, after the picture turn's "Ab tum batao.").

**Ready for a judged run: no.** B1, B2 and B3 stand in the way. Each is on a driven path only, and each needs one field: s3 `workedExample.why`, s2 `yourStep.simpler` and s2 `workedExample.simpler`.
