# Third read, round d39: c6-maths-ch07-t03 (staged, to go live)

Diff `b49c1dafe..c242c6bf4`. Checker plain, `--standard`, `--d36` (staged): exit 0. Walk `--staged`: `check-run` exit 0,
gated 0. Regenerated files put back.

## Findings

No A. Nothing in the diff tells a card's answer or says something false of the screen as held.

**B1. At the 5/6 card, `rem[0].simpler` says the same thing as `then.simpler`** (stuck 38 then 42, steering 16 then 22). Child: "5/12" each time.
"…rang utni hi jagah lega, bas chhote hisson mein." is followed four turns later by "…rang dono mein ek hi jagah tak pahunchta hai; bas
doosri patti mein woh rang zyada, chhote hisson mein bata hai." Both say "same room, smaller parts", and both end on the same tail. So the
four wordings carry two ideas, each said twice: whyAlt and sayAlt say the coloured parts are cut too (the "lakeer" is at least an action),
and then.simpler and rem.simpler say the colour takes the same room. Each is true over its own board (6/5 and 12/0 bars; the remediation's
2/3 over 4/6). rem.simpler must give another way in, not a third telling of then.simpler's idea.

**B2. The new `s1 e[0].ask.simpler` is that card's `whyAlt` again** (no child walks it; the path is "3/12", whyAlt, then "pata nahi", as at
offtopic 8). whyAlt: "…har ek 3 chhote hisse ban jaata hai." simpler: "…kaatne par woh 3 chhote rangeen hisse ban jaata hai." That is the
same idea in nearly the same words. At stuck 8 and steering 8 it follows the chocolate wording and is fine: it is true of the uncut 4-part
bar, it leaves 4 × 3 and 3 × 3 to her, and the `hindi` form no longer asks what was just given. It must be a way in that whyAlt is not.

**C1.** At stuck 42 and steering 22, "bata hai" can be read as "bataa" (told). Use a word for divided that cannot be misread.
**C2.** s3 `rem[1].say` now ends "numbers nahi, rang ki tulna karo" before "6/8 aur 15/20…?", which is drawn on no board. The child has no
colour to compare. Its simpler opens on the same rule ("Numbers dekh kar faisla mat karo"), so the second reader's C1 still holds.
**C3.** `then.simpler` ends on the colour. Where the walk drops the question (steady 8, stuck 38), the last thing she hears is not about the
fraction (R4's exception).
**C4.** The join "Hisse phir mila do toh pehli patti ban jaati hai" (steady 4, offtopic 4) uses e2's own strips with no numbers. e2's
"Ulta bhi hota hai" (steady 12, offtopic 10) is still heard as half-told. This is small.

**s3 `rem[1]` board (8 parts with 2 coloured over 4 parts with 1 coloured):** no child reaches it. On the path e2 "12/16", the reteach,
then the 6/8-vs-15/20 card, the say, simpler, sayAlt and viewCaption are each true of the two bars. The board does not draw the then-key.
The cards that route to it are s3 e2 (9/12 vs 12/16), chk1 (14/35 vs 9/21) and its own then-card, and none of them is answered by 2/8 = 1/4.
The remediation lookup works within one skill (`compile.js:248`), so s1's 1/4 cards never route to it.

The worked close at steady 26, stuck 52 and offtopic 20 is said in whole sentences, with its reason, and is true of its board.

## The second reader's rows

| Row | Verdict | Walk row |
|---|---|---|
| A1 s1 e1 simpler tells | cured; new B2 (same as whyAlt) | stuck 8–10, steering 8 |
| A2 then.simpler false, key | cured | steady 8, stuck 38, steering 16 |
| B1 join is e2's example | cured (C4 residue) | steady 4, offtopic 4 |
| B2 s3 rem1 names 9/12 | cured | unreached |
| B3 help alike at 5/6 | partly: two ideas twice (B1) | stuck 36–42, steering 16–22 |

## For the walk order
"Ab tum batao, main sun rahi hoon." / "Jo bhi socha hai, woh bol do." with the question unsaid (steady 8, stuck 38, steering 22).

Would anything stop it going live: no. There is no A, and every changed sentence is true of its screen.

**Ready for a judged run: no.** B1 and B2.
