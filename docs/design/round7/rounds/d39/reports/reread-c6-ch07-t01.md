# Second read, round d39: c6-maths-ch07-t01 (live)

Fixer `66a8fa054`, against `e2ffced99`. Offline walk with four children: `check-run` exits 0. The checker passes plain, `--standard` and `--d36`. Rows are 0-based in my walk.

## Findings (no A)

**B1. Steady 40, offtopic 58: "7 dost".** She now hears her own mistake: "Tumne sirf yeh dekha ki hissa 1/3 se chhota ho; woh 1/6 se bada bhi chahiye…". The reask follows in the same turn: "Hissa 1/3 se chhota aur 1/6 se bada chahiye…". Row 38 had just told both conditions, so "1/6 se bada" is said three times in two turns. The `whyAlt` must give her a way to see that 1/7 falls below 1/6, not restate the condition.

I walked the step's other wrong answers by hand (help.js). "2 dost", "1/7" and a second "7 dost" each get `yourStep.simpler` ("…Dost unse zyada hon toh hissa chhota, kam hon toh bada…"). It fits all of them, so no wrong answer is left without help.

**B2. Steady 12 ("second wala"), steering 26 ("middle wala").** She hears "beech wala hissa 5 cm, teen milkar 15 cm". "Beech wala" hears her. "Teen milkar 15 cm" does not say three of what. Her own strip's three parts (7 + 5 + 3) also make 15 cm, so the sentence does not say why the middle piece is 1/3. It must say that three pieces OF THAT LENGTH make 15 cm (one word: "aise").

**B3. Stuck 54.** The new ending "kyunki pizza wahi hai, bas zyada hisson mein bata" is the point's reason from row 52 ("kyunki wahi patti zyada hisson mein bati"). Row 56's `simpler` says it a third time. The wording must end on something new, not that reason.

**B4. Not walked: `skills[2].explain[2].simpler`.** This is the card's third help rung. It ends on one part ("…hisson ki ginti se bhaag do; 2 hisse hon toh har hissa 50 cm"). Applied to fifths, it leads to "20 cm", the card's named wrong answer (R3). It must end on the parts taken together.

**B5. `wrap.ack[2]`: "Achha, sun liya; aisa lagna bilkul theek hai." (R1).** `ackFits` lets it reach "theek tha", "haan" and "bore ho gaya", and the first wrap turn can reach any line (steady 87). The reassurance is false after "haan" or "theek tha", so the form must drop it. Form 1 fits every reply but "maza aaya". Form 2, the thanks, never reaches "thoda mushkil tha". (Part 3's change, not the fixer's.)

**C1. Steady 12.** The coloured piece of the answer board's equal strip is the first one, not the middle one.

**C2. `skills[0].explain[1].simpler`, not walked.** "Jis hisse jaise teen milkar…" is clumsy. It is true of the A/B board and leads to 5 cm.

**C3. Stuck 36, steady 6.** "Chalo, ab tumhari baari." and "Ab tum batao." are the walk's (R4).

**Captions.** `altCall` draws `fraction-line@1` with `dens [2,4]` / `[3,6]`: one line, the first denominator's ticks above, the second's below, each fraction marked. Both new captions are true of it.

## The first reader's rows

| Row | Now |
|---|---|
| A: "do lines" captions | Cured. |
| B: s1 e2 close, "middle wala" | Partly cured: it hears her, but the reason does not yet say why (B2). |
| B: e2 `simpler` points to "koi nahi" | Cured (C2). |
| B: "7 dost" gets the re-teach | Cured (steady 40, offtopic 58), with a new repeat (B1). |
| B: "3/5" | Cured (steady 72). |
| B: s3 e3 help says one idea twice | Cured, but the new wording ends on one part (B4). |
| B: help ends on a count (steady 6, stuck 36) | Cured. "Paanch mein se ek" reads as 1/5 (items.js). |
| B: steady 8 affirms "1/4" | Not cured: the `pointAlt` is unchanged. It is true of its page, and row 6 now gives the way in first. Small. |
| B: stuck 6/8/12, three 1/4 wordings | Cured. |
| B: stuck 54, card asked twice | Cured, by a repeat (B3). |
| C rows | Left. I agree with the fixer. |

**Ready for a judged run: no.** In the way: B1 (steady 40, offtopic 58), B2 (steady 12, steering 26), B3 (stuck 54), B5 (`wrap.ack[2]`), and B4 (one field) in the same pass.
