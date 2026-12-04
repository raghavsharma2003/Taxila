# Fixer d39: c6-maths-ch07-t03 (staged)

Script commit `b49c1dafe`. Rows are from my walk after the fix.

| Finding | Fixed | Heard |
|---|---|---|
| 1 A s1 rem[0].say | "Chahe kaato ya milao…" → "Pehli patti 2/3 hai. Doosri mein har hissa 2 mein kata: kul 3 se 6, rangeen 2 se 4, toh 4/6. Do-do hisse milao toh 4/6 phir 2/3 ho jaata hai." Speaks the board, reads the join back (Pass 5), no then-key | steady 4, stuck 34, offtopic 4, steering 10 |
| 2 B then.simpler | "…dobara gino…" → "Pehli patti ke har hisse ke neeche doosri patti ke do chhote hisse hain, yaani har hissa dugna hua. Isliye 5/6 ka neeche bhi dugna hota hai, aur upar bhi dugna." | steady 8, stuck 38, steering 16 (split, bars left) |
| 3 B s3 rem[1].say | → "Pehli patti mein 12 mein se 9 rangeen, doosri mein 4 mein se 3. Numbers alag, par rang dono mein ek hi jagah tak hai. …" sayAlt → dividing 9/12 by 3 to 3/4 | not reached |
| 4 B s2 e[1].viewCaption | → "Yahan 2/3 dikh raha hai: 10/15 ke hisse paanch-paanch milkar 3 mein se 2 bante hain." | not reached |
| s3 rem[0].sayAlt "Upar" | → "Seedhi ke aakhri dande tak…" | not reached |
| Help at 5/6 alike | row 2 gives a new handle | stuck 36–42 |
| s1 bridge simpler | → "Aage yeh ginti bina patti banaye, sirf numbers se nikalenge." | not reached |
| Main: s1 e[0] simpler | → "Socho, ek hissa 3 chhote hisse ban gaya. Toh poori patti mein 4 baar 3 hisse hain, aur rangeen 3 baar 3: yahi naya bhinn hai." | stuck 8, steering 8 |
| Main: close + card | answer → "6/8 aur 9/12, dono 4 mein se 3: rang barabar."; why → "ek size ke hisson mein hi ginti milti hai". Words 70/72/71/71 → 60/62/61/61 | steady 26, stuck 52, offtopic 20, steering 38 |
| R1 acks | Already fit R1 (noting / thanks / either). Not changed | |

I read every remediation say against its board. The two that did not name their drawing were s1 rem[0] and s3 rem[1], both fixed.

**C findings.** Fixed: "baant" → "bhaag", and the s3 rem[0].simpler no longer says "factor dekho". Left: the 15/20 label, because the checker warns on "3/4 = 15/20"; the s3 step board (the walk's); the dead step whyAlts.

**Keys re-solved, all unchanged:** 10/12, 9/12, same, 8/11, 2/5, 3.

**Checks.**
- The checker exits 0 in plain, `--standard` and `--d36`. Its output differs from HEAD only in remediation word counts.
- `--all` exits 1 on c5-maths-ch02-t03, another agent's uncommitted file.
- The walk exits 0. `check-run` exits 0 with every gated predicate 0 and the same 13 pending as before.
- Of the four test files, three tests fail, none from this script: d32-lists on c4-ch01-t02, and the P6 and Studio-014 tests on live pilots. `d32Errors` on this script gives [].

**Live board rules.** I ran `r7-board-ref` from a symlink mirror with this script among the live scripts: 17/17 pass, including the SC2 and director5 loops.

**Boards:** none changed.

**Commits:** `b49c1dafe`, `10afaf37e`.

**A second reader should hear first:** steady 4, stuck 34–42, steering 8, steady 26.

## Second pass (after reread-c6-ch07-t03.md), commit `c242c6bf4`

| Finding | Old → new | Heard |
|---|---|---|
| A1 s1 e[0].ask.simpler | "…4 baar 3 hisse … rangeen 3 baar 3: yahi naya bhinn hai." → "Sirf ek rangeen hisse ko dekho: kaatne par woh 3 chhote rangeen hisse ban jaata hai. Har hisse ke saath yahi hota hai, rangeen ho ya nahi." (one part only; both counts and the `hindi` form's question left to her) | stuck 8, steering 8 |
| A2 + B3 then.simpler | "…har hissa dugna hua … upar bhi dugna." → "Doosri patti mein pehli ka har hissa do chhote hisson mein kata hai, isliye hisse zyada hain. Pehli ka rang seedha doosri par utaar do: rang utni hi jagah lega, bas chhote hisson mein." | steady 8, stuck 38, steering 16 (split, bars held) |
| B3 rem[0].simpler | "Rangeen hisse bhi patti ke hi hisse hain…" → "Dono pattiyan ek jitni lambi hain, aur rang dono mein ek hi jagah tak pahunchta hai; bas doosri patti mein woh rang zyada, chhote hisson mein bata hai." | stuck 42, steering 22 (over the rem's 2/3-over-4/6 board) |
| B1 rem[0].say, last sentence | "Do-do hisse milao toh 4/6 phir 2/3 ho jaata hai." → "Hisse phir mila do toh pehli patti ban jaati hai." (no numbers, not e2's frame) | steady 4, stuck 34, offtopic 4, steering 10 |
| B2 s3 rem[1] | board 12/9 + 4/3 → 8/2 + 4/1 bars. say → "Pehli patti mein 8 mein se 2 rangeen, doosri mein 4 mein se 1. Numbers alag, par rang dono mein ek hi jagah tak hai. Isliye numbers nahi, rang ki tulna karo."; sayAlt → 2/8 ÷ 2 = 1/4; viewCaption "baarah" → "aath"; `move` to match | not reached |
| C2 worked close | → "6/8 aur 9/12 dono 4 mein se 3 hain: dono mein rang barabar hai."; why → "ginti ki tulna ek size ke hisson mein hi hoti hai". Words now 66/68/67/67 | steady 26, stuck 52, offtopic 20, steering 38 |
| C3 s2 e[1].viewCaption | "10/15 ke" dropped | not reached |

At the 5/6 card, two of the four help wordings are now other ways in: then.simpler (carry the colour down) and rem.simpler (same length, same reach). whyAlt and sayAlt stay "the coloured parts are cut too".

**Routing check.** I checked every card that routes to every remediation, and the follow-up cards. s3 rem[1] (from e3 9/12 and 12/16, and c2) was the only remediation that drew or named a routed card's fraction or its then-card's 3/4. 2/8 and 1/4 appear on no card in s3.

**Board changed:** `skills[2].remediation[1].board`, still fraction-bars@1, now with parts 8/4 and shade 2/1. The template and the board count are unchanged.

**Left:** C1 for s3 rem[0].simpler (any rewording repeats then.simpler's "table"). Close plus card is still about 67 words.

**Keys re-solved:** 10/12, 9/12, 6/8 vs 15/20 (same), and 3. All unchanged.

**Checks.**
- The checker exits 0 in all three modes. Its output differs from HEAD only in remediation word counts.
- The walk exits 0. `check-run` exits 0 with gated 0 and 13 pending, the same as before.
- `r7-board-ref` from the mirror passes 17/17. `d32Errors` gives [].
- Of the four test files, 2 fail, both on scripts other than this one (the P6 and Studio-014 tests read the live pilots).

## Third pass (after third-c6-ch07-t03.md), commit `56a84b69f`

| Finding | Old → new | Heard |
|---|---|---|
| B1 + C1 `skills[0].remediation[0].simpler` | "Dono pattiyan ek jitni lambi … chhote hisson mein bata hai." → "Pehli patti ka ek hissa doosri ke do hisson jitna hai. Isliye pehli ke har hisse ke badle doosri mein do hisse aate hain, rangeen ke badle rangeen." I chose a third way in (an exchange: one big part for two small ones, read on its own 2/3-over-4/6 board) over no field, because the walk's help ladder would then repeat another wording in its place. | stuck 42, steering 22 |
| B2 `skills[0].explain[0].ask.simpler` | "Sirf ek rangeen hisse ko dekho…" → "Har purana hissa ek dabba socho, jismein 3 chhote hisse hain. Patti mein 4 dabbe hain aur 3 dabbe rangeen; naya bhinn chhote hisson mein batana hai, dabbon mein nahi." This uses groups, not cutting. Both counts are left to her, and the `hindi` form beside it still asks them. | stuck 8, steering 8; driven path below |
| C3 `then.simpler` | the tail "rang utni hi jagah lega, bas chhote hisson mein" → "jitne chhote hisse rangeen hon, wahi naye bhinn ka upar hai." (ends on the fraction, not the key) | steady 8, stuck 38, steering 16 |
| C2 s3 `rem[1].say` and `simpler` | the say's end "rang ki tulna karo" → "Isliye dono ko lowest terms mein likh kar aamne-saamne rakho." The simpler → "Bade numbers ka matlab bada bhinn nahi hota. Har bhinn ke upar aur neeche ko ek hi number se bhaag dete raho, jab tak ho sake; phir dekho dono kya bane." The say no longer echoes the s3 e3 point's "laakar dekho" (steady 70). | not reached |

- **Driven path** (`--drive`, first card: "3/12", follow-up right, "3/12", "pata nahi"): row 8 is the `whyAlt` (cutting) and row 10 the boxes. The two are distinct. After the next "pata nahi" (row 12) the walk gave the pointAlt, not the `hindi` form.
- **Help at the 5/6 card** now runs: whyAlt (cut too), then.simpler (carry the colour down), sayAlt (lakeer: cut too), rem.simpler (exchange). That is three ideas; "cut too" is still heard twice (whyAlt and the lakeer sayAlt), which this pass left as they were.
- **Left:** C4. e2's "Ulta bhi hota hai" is still half-told by the remediation's join clause, which the second pass already made numberless.

**Checks.**
- The checker exits 0 in all three modes. The only difference from the second pass is s3 rem[1]'s say word count (35).
- The walk exits 0. `check-run` exits 0 with gated 0 and 13 pending, the same as before.
- No board changed, so I did not rerun the live board rules.

## For the walk order
- A help turn that ends "Ab tum batao, main sun rahi hoon." with the question not said: steady 8, stuck 38, steering 22.
- An ack that names "mushkil", chosen by the kind of reply (R1).
- Close and card are still about 61 words. "Toh poora jawab:" and the lead-in are the walk's.
