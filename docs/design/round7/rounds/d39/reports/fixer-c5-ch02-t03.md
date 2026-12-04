# Fixer, round d39: c5-maths-ch02-t03 (live)

Walk: `/tmp/claude-0/s/024893540977/scratchpad/d39/fx-c5-ch02-t03/dry`. Every A/B fixed; none left as a misread.

| Reader's B | Now | Heard |
|---|---|---|
| s3 c3 help by doubling | `simpler`: taken vs left, "…rang theek beech tak hota hai; ab batao bada kaun hai."; 3/7 `why` ends "Dono ko aadhi patti se milaao." | not reached |
| s3 rem[0].then "teen guna" | `why` "1/3 ke upar-neeche 3 se guna hokar 3/9, 4 se guna hokar 4/12; 5/12 aise nahi banta, isliye 2"; `simpler` checks 5/12 by the multiplier | not reached |
| s3 rem[1].then numbers (R7) | "2/7 ke barabar fraction ka upar 4 ho…", key 14, wrongIfMis 9 | steady 82–84 |
| s1 rem[0] follow-up | `sayAlt` number line (1/2, 2/4 one mark); `simpler` lay one colour on the other; `then.simpler` ends "…batao kiska zyada hai, ya barabar." | stuck 40–44 |
| s2 rem[1].say denial | opens "4 hisson se 8 banane ke liye…", ends "…jodne se barabar fraction nahi banta." | steady 46, stuck 72, steering 50 |
| Help repeats | s1 e2 `ask.simpler` half the strip; s2 e3 `ask.simpler` "aadha kahan aata hai"; s2 e2 `pointAlt` coins; s2 rem[0] `simpler` "sirf khaali hisse kaate…"; s3 rem[0] `simpler` join parts two by two | steady 36, steering 46, 56 |
| 4.7 images | roti `pointAlt`s → apple, rope; s3 rem[1] `sayAlt` a third strip; s3 e1 `pointAlt` two strips | steady 8, stuck 6 |
| s3 c3 told reason | "7 wali patti ke 3 hisse beech tak nahi pahunchte, 8 wali ke 4 theek beech tak: isliye 4/8 bada hai" | not reached |
| worked `why` | "12 wale chhote hisson mein Rahul ke 9 hain aur Mohan ke sirf 8, yaani ek hissa kam" | steady 72 |
| `wrap.ack` (R1) | "Theek hai, maine sun liya." / "Achha, batane ke liye shukriya." / "Hmm, theek hai, samajh gayi." | steady 92 |

**C fixed:** s1 e3 caption "pehle chaar hisson" (stuck 18); "rangin/rangeen" ×4; s2 e1 `hindi` "Pehli patti ke jo 2 hisse rang wale hain" (offtopic 36); `asidePark[0]` "…maine yaad rakh li hai…", which is true at a first park too. **Left:** s3 e3 `ask.simpler`.

**Re-solved:** 2/7: 2×2=4, 7×2=14; adding 2 gives 4/9; keeping 7 gives 4/7. Boards (R5): posing `wholes@1` 7/2; answer one whole titled "2/7 = 4/14", because `wholes@1` stops at 12 parts. Every other key is unchanged.

**Checks:** plain, `--standard` and `--d36` exit 0. `--all` fails only on c5-ch02-t01's uncommitted edit. Walk 0. check-run 0, with the reader's pending counts. Tests: 2 fail (r8-picture-turn 22, 34), from c4/c6 counts; this topic matches.

**Commits:** 001ab72cd, ee70e8f7f, d020a1554 (+ this trim).

**Hear first:** steady 82–84, stuck 40–44, steady 72.

## For the walk order
- R1: a reply to "mushkil" by name.
- steering 56: "Ab tumhari baat sunti hoon.", with the question unsaid.
- stuck 40: "Apna jawab tum khud bolo." after help that already asks.
- thenHelpOtherBoard stuck 42/44 (true); pointNoFit 7; vpcWhole 2; cardNoFit steady 72; returnColdAfterVerdict offtopic 44.
- `asidePark` rotated into a first park.
- 4.14 K1 values.

## Second pass (after the reread)

| Finding | Old → new | Heard |
|---|---|---|
| A1 s2 e3 `ask.simpler` | "2/4 yaani 4 mein se 2, theek aadha. Ab is line par aadha kahan aata hai…" → "Is line ko 0 se 1 tak chaar barabar hisson mein baanto, aur 0 se do hisse aage chalo. Jahan pahuncho, woh mark 0 se ginkar dhoondo." Does not say what 2/4 equals; it gives something to do on the held line (fraction-line, 6 gaps). | steady 36, steering 56 |
| B1 s3 rem[1].then board | The answer board (one whole titled "2/7 = 4/14") and its `answerViewCaption` are removed, which the checker allows. The close "Upar 2 × 2 = 4 hua, toh neeche bhi 7 × 2 = 14" is now said over the posing 7-part strip and claims nothing about it. | steady 84 |
| B2 s3 rem[0].then.simpler | "5/12 jaancho: neeche teen se baarah chaar ke guna se bana, par upar ek se paanch nahi…" → "1/3 ke upar-neeche ko chaar se guna karo: neeche baarah banta hai, par upar paanch nahi, toh 5/12 barabar nahi. Baaki dono ko bhi aise hi jaancho, aur batao kitne barabar hain." | not reached |
| C2 s1 rem[0].sayAlt | "…Jagah ek hai, toh rang bhi ek jitna hai." → "…Do naam, par mark ek hi hai." | stuck 42 |
| C3 s3 rem[1].sayAlt | "rang lagbhag poori patti par hai" → "rang patti ke aadhe se kaafi aage tak hai" | not reached |

C1 and C4 left. Board changed: `s3.remediation[1].then.answerBoard` removed (`wholes@1`); a test may count one answer board fewer for this topic. r8-picture-turn's counts did not move for this topic.

Checks: plain, `--standard`, `--d36` exit 0; `--all` 0. Walk 0. check-run 0, with the same pending counts. Tests: the same 2 failures (c4/c6), none from this script.

Commits: e2aec790f (script), plus this report section.

## Third pass (after the third read)

| Finding | Old → new | Heard |
|---|---|---|
| A1 `skills[1].explain[2].ask.simpler` | "Is line ko 0 se 1 tak chaar barabar hisson mein baanto, aur 0 se do hisse aage chalo. Jahan pahuncho, woh mark 0 se ginkar dhoondo." → "Socho, chaar hisson wali ek patti, jiske do hisson mein rang hai, is line ke neeche 0 se 1 tak bichhi hai. Rang jahan khatam hota hai, line par uske theek upar wala mark dhoondo." | steady 36, steering 56 |
| C1 `skills[2].remediation[0].then.simpler` | "…neeche baarah banta hai, par upar paanch nahi…" → "…neeche baarah banta hai aur upar chaar, paanch nahi; toh 5/12 barabar nahi…" | not reached |

A1:
- The help is the lesson's own strip (2/4 as four parts with two coloured), pictured along the line held: 0 to 1 in six gaps, with 1/3 at tick 2.
- The last step, the mark above the colour's end (tick 3), is hers.
- It has no "aadha" and no "beech", is not the `whyAlt`, does not count gaps, and ends on finding the mark.
- At steady 36 the re-ask follows with "0 se ginkar" said once. At steering 56 it follows her third "2"; nothing in it now points to mark 2.

No board changed. Checks: plain, `--standard`, `--d36` and `--all` exit 0; walk 0; check-run 0, every gated predicate 0, same pending counts. Tests: the same 2 failures (r8-picture-turn 22, 34; c4/c6 counts).

Commits: a606f9a07 (script), plus this section.
