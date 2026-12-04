# Fixer, c6-maths-ch07-t01 (round d39)

Rows are 0-based under `director` in my after-walk.

| Reader finding | Fixed | Where it is heard now |
|---|---|---|
| A: `skills[1].explain[1].viewCaption` and `workedExample.viewCaption` say "do lines" | "…0 se 1 ki do lines ban gayi hain: ek par 1/2…, doosri par 1/4" → "…0 se 1 ki ek hi line par aa gayi hain: line ke upar 1/2 ka nishaan, line ke neeche 1/4 ka" (the worked one: 1/3 and 1/6, and it keeps "1/6 ka nishaan 0 ke zyada paas hai"). Checked against `altCall` → `fraction-line@1` `dens` and `fractionLine2`: one line, the first den ticked above, the second below. | not walked |
| B: s1 e2 close to "middle wala" | whyShort "patti ke teen barabar hisse 5-5 cm ke hote" → "beech wala hissa 5 cm, teen milkar 15 cm". Answer board kept: its third strip, "15 cm: teen 5 cm hisse", is what "teen milkar 15 cm" is about. `wholes@1` cannot draw 7, 5, 3 to scale (unequal parts are drawn 1/2, 1/4, 1/4), so a 7/5/3 board would be false. | steady 12, steering 26 |
| B: `skills[0].explain[1].simpler` leads to "koi nahi" | "…Jo teen hisse aise poore milein, wahi 1/3 hain." → "…Hisse alag-alag lambai ke hon tab bhi, jis hisse jaise teen milkar poori patti banayein, woh 1/3 hai." (I dropped the B overlay clause to stay within 35 words.) | not walked |
| B: "7 dost" gets the bigger-denominator re-teach | R6: I removed `workedExample.yourStep.targets` (s2). "7 dost" now reads as the step's listed wrong answer with no remediation, and its `whyAlt` is said. | steady 39→40 and offtopic 57→58: "7 dost sahi nahi hai. Tumne sirf yeh dekha ki hissa 1/3 se chhota ho; woh 1/6 se bada bhi chahiye…" + reask. Steady 41 "4 doston mein" → 42 right. The remediation is still reached from c2 (steady 52). |
| B: "3/5" hears a below-1 case | `skills[2].remediation[0].say` → "…Bhinn mein upar 2 roti, neeche 5 bachche; roti kam hain, toh hissa ek poori roti se kam." The checker refuses "2/5" in figures here, because the then-card's board does not draw it. The `then.why` lost its trailing "roti upar, bachche neeche", so turn 74 does not say it a second time. | steady 72, 74 |
| B: s3 e3 card help is one idea twice | `explain[2].simpler` (100 sikke) → "Metre ko jitne bhi barabar hisson mein kaato, ek hissa nikalne ke liye 100 cm ko hisson ki ginti se bhaag do; 2 hisse hon toh har hissa 50 cm." | not walked |
| B hunt 1: steady 6 "…hisse gino" leads to "8" | ask.simpler ends "…uske ek hisse ke fractional unit mein neeche wahi ginti aati hai." | steady 6, stuck 8, steering 8 |
| B hunt 1: stuck 36 leads to "5" | yourStep.simpler ends "…aur 6 cm wala hissa un barabar hisson mein se ek hai." | stuck 36→37 "paanchvaan hissa" |
| B hunt 3: steady 8 affirms "1/4"; stuck 6/8/12 hear three 1/4 wordings | `explain[0].simpler` second sentence → "Aath barabar hisson mein se ek ko bhi isi tarah naam do." The way in also reaches steady 6 (above). | stuck 12 |
| B: stuck 53→54 card asked twice; pizza count | `skills[1].explain[0].pointAlt` no longer asks; it ends "…kyunki pizza wahi hai, bas zyada hisson mein bata." | stuck 54 |

C findings, all left:
- `skills[0].explain[1].viewCaption`: a circles caption fails the checker ("view drawn is none over a strip board"), while `altCall` gives circles. The checker and the walk disagree, and there is no path to it.
- dost/log/bachche.
- Steady 62 "3 roti".

Keys and accept lists are unchanged. I solved each touched card again: 1/8, 5 cm, 4 dost, 1/5, 4/7, 40 cm.

## Checks
- Checker plain, `--standard`, `--d36`: exit 0, as before. The only changed line is "say 33 + card 15 = 48/49".
- `--all` exits 1, from c4-maths-ch05-t01 and c5-maths-ch02-t03. Those are other agents' uncommitted edits.
- Offline walk: exit 0. `check-run`: exit 0, every gated predicate 0. Pending: `pointNoFit` 9 (was 8; the new one is steady 56, the same aside-into-point shape on the shifted path) and `vpcWhole` 1.
- Tests: 5 fail, none from this file.
  - `r8-d37-054d` D1 (:88) fails on `joints.asideReturn[1]` "…usmein tumhare saath kaun-kaun hota hai?", the author's part-2 change. I changed no pinned word.
  - The other failures are counts or forms from other scripts. This topic's rows in picture-turn :368 are identical.

## Commits
- `66a8fa054` script
- this report

## Read first
Steady 40, 72, 74; stuck 12, 36, 54; steady 12.

## For the walk order
- "Ab tum batao." after help (steady 6) and "Chalo, ab tumhari baari." (stuck 36).
- Steering 8: `hindi` is stacked after `ask.simpler` and gives the count right after asking for it.
- `pointNoFit`: an aside into a point ends on its check-in (steady 56, 62).
- K1 (4.14): steady 14.
- The checker's second view of `wholes@1 as:bar` is "none", while `altCall` draws circles.

## Second pass (reread-c6-ch07-t01.md)

| Finding | Old → new | Walk row |
|---|---|---|
| B1: "7 dost" restates the condition | `yourStep.whyAlt` "Tumne sirf yeh dekha ki hissa 1/3 se chhota ho; woh 1/6 se bada bhi chahiye…" → "6 se zyada doston mein baanto, toh har hissa 1/6 se bhi chhota ho jaata hai; ab apna option phir se dekho." The checker refuses a "7" in this help without a "4" (Learning 020 rule 9), so the wording says "more than 6" instead. | steady 40, offtopic 58 |
| B2: three of what | whyShort → "beech wala 5 cm, teen aise milkar 15 cm" | steady 12, steering 26, offtopic 12, stuck 16 |
| C1: board colours the first piece | Left: `wholes@1` shades only the first `shade` pieces, and no parameter picks the middle one | |
| B3: pointAlt repeats the point's reason | "…kyunki pizza wahi hai, bas zyada hisson mein bata." → "…6 doston wala har hissa chhota hoga. Ab board par pehli patti ke ek hisse ke neeche doosri patti ki lakeeren dekho." Held: fraction-bars, both strips. | stuck 54 (56 now says the reason a second time, not a third) |
| B4: metre help ends on one part | `skills[2].explain[2].simpler` → "…ek hissa 100 cm ko hisson ki ginti se bhaag dekar milta hai; phir jitne hisse poochhe hain, utne hisson ki lambai jodo." | not walked |
| B5: `wrap.ack[2]` (R1) | "Achha, sun liya; aisa lagna bilkul theek hai." → "Achha, theek hai, sun liya." The forms now: [0] noting, no thanks; [1] thanks; [2] noting, no thanks. None grades, praises or promises. | not reached; first wrap turn is steady 88 [0], second is steady 90 [1] |
| C2: clumsy wording | `skills[0].explain[1].simpler` "jis hisse jaise teen milkar…" → "jo hissa teen baar jodne par poori patti ban jaaye, woh 1/3 hai." | not walked |

Checks: the checker passes plain, `--standard` and `--d36`, the same as before. The walk exits 0, and `check-run` exits 0 with `pointNoFit` 9 and `vpcWhole` 1 pending. The tests show the same 5 failures as in the first pass, none from this script. Commits: `444ccd262` script, plus this report.

For the walk order (R1): a reply that hears "mushkil" by name is a kind-specific form the walk would have to build.

## Third pass (third-c6-ch07-t01.md; main's R7 ruling)

| Finding | Old → new | Walk row |
|---|---|---|
| B1: any true reason for "7 dost" gives away c1's key 7 | The worked example's wrong option changes from 7 to 8 everywhere it is named: `problem`, `problemAlt`, `givens`, step 1's `reask`, `accept` ("1/2, 1/4 aur 1/8"), `right`, `whyAlt`, `told` ("aur 8 mein 1/8"), `result`, both `resultBoard`s ("8 dost: 1/8"), `yourStep.prompt`/`reask`/`simpler` ("2, 4 ya 8"), `wrongIfMis` (8 dost, aath dost, 8 …), the worked `why` ("aath bahut zyada"). Key and accept are unchanged (4 dost). New `yourStep.whyAlt`: "Tumhare chune doston mein patti neeche wali patti se bhi zyada hisson mein bategi, toh har dost ka hissa uske ek hisse se bhi chhota hoga, jabki usse bada chahiye." It names no number: the checker's rule 9 refuses "8" without "4", and "tukda" breaks one word per idea. | steady 38→40, offtopic 56→58 (held: the worked board `wholes@1`, kept, strips of 3 over 6 parts) |
| C1: stuck 54 "lakeeren" | → "…doosri patti ke hisse dekho." | stuck 54 |
| C4: "jo hissa" | → "jis hisse ko teen baar jodne par poori patti ban jaaye" | not walked |

**Solved again, cold.**
- Own step: 2 → 1/2, more than 1/3; 8 → 1/8, not more than 1/6; 4 → 1/4, between them. Key 4 dost.
- c1: fewest parts each smaller than 1/6 is 7. The reason never names it.

**"8 dost" walked.**
- It reads as the listed wrong answer with no remediation (no `targets`), and the own reason is said (steady 40).
- The two turns after: steady 41 "4 doston mein" → 42 right, with the worked `why` "do dost bahut kam hain aur aath bahut zyada", then c1 is posed. At 43 "7" → 44 right.
- c1 asks for a number the lesson has not said.

**Checks and tests.**
- Checker plain, `--standard`, `--d36`: 0, same as before.
- Walk 0; `check-run` 0, with `pointNoFit` 9 and `vpcWhole` 1 pending.
- Tests: the same 5 failures, none from this script.
- No test pins "7 dost". The only mention is a comment in `evals/hybrid-side-by-side/d30-predicates.mjs:74`. The frozen run fixtures (director31, director35) carry the old option.

Commits: the third-pass script commit (hash in the commit list of the final message), plus this report.
