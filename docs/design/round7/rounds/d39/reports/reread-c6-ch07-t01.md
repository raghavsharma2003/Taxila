# Second read, round d39: c6-maths-ch07-t01 (live)

Fixer commit `66a8fa054`, diffed against `e2ffced99`. I walked it offline with four children: exit 0, and `check-run` exit 0 with every gated predicate at 0 (pending: `pointNoFit` 9, `vpcWhole` 1). I put the two regenerated files back. The checker passes plain, `--standard` and `--d36`, all exit 0. Rows are 0-based under `director` in my walk.

## Findings

No A.

**B1. Steady 40 and offtopic 58 ("7 dost").** The child hears her own mistake now: "Tumne sirf yeh dekha ki hissa 1/3 se chhota ho; woh 1/6 se bada bhi chahiye, toh har option ka hissa 1/6 se bhi milao." The reask comes straight after it in the same breath: "Hissa 1/3 se chhota aur 1/6 se bada chahiye: …". Row 38 had just told both conditions. So "1/6 se bada" is said twice in one turn and three times in two turns. The `whyAlt` has to give her the way to see that 1/7 falls below 1/6, not the condition that the reask repeats.

The step names no other wrong answer. I walked the unnamed ones by hand (help.js `ownReasonFits`, `ladderSpec` your_step):
- "2 dost" and "1/7" get `yourStep.simpler` ("Board ki dono pattiyon ke hisse gino. Dost unse zyada hon toh hissa chhota, kam hon toh bada…"). It fits both.
- A second "7 dost" gets the same `simpler`, then the worked `simpler`.

No answer at this step is left without help that fits it. The bigger-denominator remediation is still reached from c2.

**B2. Steady 12 ("second wala") and steering 26 ("middle wala").** She hears: "beech wala hissa 5 cm, teen milkar 15 cm". "Beech wala" does hear the child. "Teen milkar 15 cm" does not say three of what: her own strip's three parts (7 + 5 + 3) also make 15 cm together, so the sentence does not say why the middle piece is 1/3 and the 7 cm piece is not. The answer board's third strip ("15 cm: teen 5 cm hisse") is what the clause means, but the words have to say it: three pieces OF THAT LENGTH make 15 cm. One word ("aise") would do it, still within 10 words.

**B3. Stuck 54.** The new ending of the point's other wording, "kyunki pizza wahi hai, bas zyada hisson mein bata", repeats the point's reason from row 52 ("kyunki wahi patti zyada hisson mein bati"). Row 56's `simpler` says the same idea a third time ("…6 barabar hisson mein bati, toh har hissa chhota ho gaya"). The card is no longer asked twice. But the old way in (fitting sixths into a third) has been swapped for a restatement. The wording should give the pizza image without the reason, or a step toward the count.

**B4. Not walked: `skills[2].explain[2].simpler`.** It is the card's third rung, after the `ask.simpler` ("…phir 2 hisse jodo") and the tape fold. It ends on one part ("100 cm ko hisson ki ginti se bhaag do; 2 hisse hon toh har hissa 50 cm"). Applied to fifths, it stops at 20 cm, the card's named wrong answer (R3). It must end on parts taken together. At the point's check-in it is true and fits.

**B5. `wrap.ack[2]`, "Achha, sun liya; aisa lagna bilkul theek hai." (R1).** `ackFits` lets this form reach "theek tha", "haan" and "bore ho gaya", and the first wrap turn can reach any line (steady 87, "mujhe laga aisa hi hoga"). "Aisa lagna bilkul theek hai" reassures a feeling, so it is false after "haan" or "theek tha". The form has to be true of any reply: keep the noting word, drop the reassurance. The other forms check out:
- Form 1 fits everything except "maza aaya".
- Form 2 carries the thanks and never reaches "thoda mushkil tha".

This was not the fixer's change (part 3).

**C1. Steady 12.** On that strip `wholes@1` colours the first piece, not the middle one, while she says "beech wala". The strip is the equal cut, so this is not false.

**C2. Not walked: `skills[0].explain[1].simpler`.** "Jis hisse jaise teen milkar poori patti banayein" is clumsy spoken Hindi. It is true of the A/B board (A is 4, 4, 4; no piece of B goes three times into 12), and it leads to 5 cm, not "koi nahi".

**C3. Stuck 36 and steady 6.** The help ends on "Chalo, ab tumhari baari." and "Ab tum batao." with the question unsaid. This is the walk's (R4).

The two captions, checked against `altCall` → `fraction-line@1 dens [2,4]` / `[3,6]` and `fractionLine2`:
- Each draws one line from 0 to 1, with the first denominator's ticks above and the second's below, and each marks its own fraction.
- "line ke upar 1/2 … neeche 1/4" and "upar 1/3 … neeche 1/6; 1/6 ka nishaan 0 ke zyada paas" are true of what is drawn.

## The first reader's rows

| Reader row | Now |
|---|---|
| A: "do lines" captions (s2 e2, s2 worked) | Cured (above). |
| B: s1 e2 close to "middle wala" | Partly cured: it hears her (steady 12, steering 26), but the reason is not yet a reason (B2). |
| B: s1 e2 `simpler` leads to "koi nahi" | Cured (not walked; C2). |
| B: "7 dost" gets the re-teach | Cured: her own reason (steady 40, offtopic 58), with a new repeat (B1). |
| B: "3/5" hears a below-1 case | Cured (steady 72): "Bhinn mein upar 2 roti, neeche 5 bachche". Steady 74 does not say it again. |
| B: s3 e3 help is one idea twice | Cured of the repeat; the new wording ends on one part (B4). |
| B hunt 1: steady 6 count; stuck 36 count | Cured. Steady 6 ends on the unit. In stuck 36, "paanch mein se ek" canonicalises to 1/5 (items.js), and the child answered "paanchvaan hissa". |
| B hunt 3: steady 8 affirms "1/4" | Not cured. The `pointAlt` is unchanged ("Isliye yeh hissa roti ka 1/4 hai"). It is true of its page (the 4-part roti), and row 6 now gives the way in before it. Small. |
| B hunt 3: stuck 6/8/12, three 1/4 wordings | Cured: stuck 12 leads to eighths. |
| B: stuck 54, card asked twice | Cured, by a repeat (B3). |
| C rows (s1 e2 `viewCaption`, dost/log/bachche, steady 62) | Left. I agree with the fixer that no path reaches the first one. |

**Ready for a judged run: no.** The rows in the way are B1 (steady 40, offtopic 58), B2 (steady 12, steering 26), B3 (stuck 54) and B5 (`wrap.ack[2]`). B4 is one field and should be fixed in the same pass.
