# Third read, round d39: c6-maths-ch07-t03 (staged)

Diff `b49c1dafe..c242c6bf4`. Checker (all three modes, staged): exit 0. Walk `--staged`: `check-run` exit 0, gated 0. Files put back.

## Findings

No A. No changed sentence tells a card's answer or says something false of its screen.

**B1. At the 5/6 card, `rem[0].simpler` repeats `then.simpler`** (stuck 38→42, steering 16→22; child: "5/12").
- then.simpler: "…rang utni hi jagah lega, bas chhote hisson mein."
- rem.simpler, four turns later: "…rang dono mein ek hi jagah tak pahunchta hai; bas … chhote hisson mein bata hai."

So the four wordings carry two ideas, each twice: "the coloured parts are cut too" (whyAlt, and sayAlt's lakeer) and "the colour takes the same room" (these two). Each is true of its board. rem.simpler must be another way in.

**B2. The new `s1 e[0].ask.simpler` is that card's `whyAlt` again** (on the path "3/12", whyAlt, "pata nahi", as at offtopic 8; no child walks it).
- whyAlt: "…har ek 3 chhote hisse ban jaata hai."
- simpler: "…kaatne par woh 3 chhote rangeen hisse ban jaata hai."

At stuck 8 and steering 8 it is fine: it is true of the uncut bar, it leaves 4 × 3 and 3 × 3 to her, and `hindi` no longer asks what it gave. It must be a way in that whyAlt is not.

**C1.** "bata hai" (stuck 42) can be read as "bataa". Use a word for divided that cannot be misread.

**C2.** s3 `rem[1].say` ends "rang ki tulna karo" before "6/8 aur 15/20…?", and neither fraction has its colour on screen. Its simpler opens on the same rule.

**C3.** Where the walk drops the question (steady 8, stuck 38), `then.simpler` leaves the colour, not the fraction, as her last words (R4).

**C4.** The join (steady 4) uses e2's strips without numbers. e2's "Ulta bhi hota hai" (steady 12) is still half-told.

**s3 `rem[1]` board** (8 parts with 2 coloured, 4 parts with 1 coloured; unreached): its say, simpler, sayAlt and viewCaption are each true of it, and it draws no key. The cards that route to it are e2 (9/12 vs 12/16), chk1 (14/35 vs 9/21) and its then-card (6/8 vs 15/20), and 2/8 = 1/4 answers none of them. Lookup is per skill (`compile.js:248`).

The worked close (steady 26, stuck 52) is said whole, with its reason.

## Second reader's rows

| Row | Verdict | Walk row |
|---|---|---|
| A1 s1 e1 simpler tells | cured; new B2 | stuck 8–10, steering 8 |
| A2 then.simpler false | cured | steady 8, stuck 38 |
| B1 join = e2 | cured (C4) | steady 4 |
| B2 s3 rem1 9/12 | cured | unreached |
| B3 help alike at 5/6 | partly (B1) | stuck 36–42 |

## For the walk order
Help ending "Ab tum batao…" or "Jo bhi socha hai…" with the question unsaid (steady 8, stuck 38, steering 22).

Would anything stop it going live: no. There is no A.

**Ready for a judged run: no.** B1 and B2.
