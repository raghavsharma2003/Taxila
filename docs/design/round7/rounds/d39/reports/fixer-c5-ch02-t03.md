# Fixer, round d39: c5-maths-ch02-t03 (live)

Walk: `/tmp/claude-0/s/024893540977/scratchpad/d39/fx-c5-ch02-t03/dry`. No finding left as a misread.

| Reader's A/B | Fixed: old → new | Heard |
|---|---|---|
| s3 c3 help judges by doubling | `simpler` "…upar ka dugna neeche tak…" → taken vs left: "Saat wali patti mein teen lo toh chaar bachte hain… Jahan liye aur bache barabar hon, rang theek beech tak hota hai; ab batao bada kaun hai." 3/7 `why` "7 ka aadha… socho" → "…Dono ko aadhi patti se milaao." `whyAlt` (strip middle) kept | not reached |
| s3 rem[0].then second check | `why` "…theek teen guna…" → "1/3 ke upar-neeche 3 se guna hokar 3/9, 4 se guna hokar 4/12; 5/12 aise nahi banta, isliye 2"; `simpler` works 5/12 by the multiplier, then "baaki dono ko bhi aise hi jaancho" | not reached |
| s3 rem[1].then numbers (R7) | 2/5→?/10 → "2/7 ke barabar fraction ka upar 4 ho…", key 14, wrongIfMis 9, 4/9; wrong "7" (4/7) | steady 82–84 |
| s1 rem[0] at its follow-up card | `sayAlt` chocolate → number line (1/2, 2/4 on the middle mark); `simpler` counting → laying the coloured part on the other; `then.simpler` ends "…aur batao kiska zyada hai, ya barabar." | stuck 40, 42, 44 |
| s2 rem[1].say opens on denial | → "4 hisson se 8 banane ke liye har hissa 2 mein kaata… ek hi number jodne se barabar fraction nahi banta." | steady 46, stuck 72, steering 50 |
| Help repeats (6) | s1 e2 `ask.simpler` → half the strip; s2 e3 `ask.simpler` → "…aadha kahan aata hai, woh mark 0 se gino"; s2 e2 `pointAlt` → coins; s2 rem[0] `simpler` → "sirf khaali hisse kaate…"; s3 rem[0] `simpler` → join the small parts two by two | steady 36, steering 46, 56 |
| 4.7 images | s1 e1/e2 `pointAlt` roti → apple, rope; s3 rem[1] `sayAlt` → a third strip (3/4); s3 e1 `pointAlt` ruler → two strips | steady 8, stuck 6, steering 6 |
| s3 c3 told reason | → "7 wali patti ke 3 hisse beech tak nahi pahunchte, 8 wali ke 4 theek beech tak: isliye 4/8 bada hai" | not reached |
| worked `why` | → "12 wale chhote hisson mein Rahul ke 9 hain aur Mohan ke sirf 8, yaani ek hissa kam" | steady 72 (said) |
| `wrap.ack` (R1) | "Theek hai, maine sun liya." / "Achha, batane ke liye shukriya." / "Hmm, theek hai, samajh gayi." | steady 92 |

**C fixed:** s1 e3 `viewCaption` "pehle chaar hisson mein rang" (stuck 18, split screen true); "rangin/rangeen" → "rang wala" ×4 (steering 14); s2 e1 `ask.hindi` "Pehli patti ke jo 2 hisse rang wale hain" (offtopic 36); `asidePark[0]` "{aside} wali baat maine yaad rakh li hai, …" (true at a first park, kept form). **Left:** s3 e3 `ask.simpler` settles only "barabar nahi".

**Re-solved:** s3 rem[1].then 2×2=4, 7×2=14, 2/7=4/14; adding 2 gives 4/9, keeping 7 gives 4/7. Board: posing `wholes@1` 7 parts, 2 shaded; answer board one whole titled "2/7 = 4/14" (14 parts is over the 12-part limit). Every other key is unchanged and checked again.

**Checks:** plain, `--standard`, `--d36` exit 0. `--all` fails only on c5-ch02-t01's uncommitted working-tree change, not on this script. Walk exit 0. check-run exit 0, every gated predicate 0, the pending rows as the reader found them. Tests: 56 pass, 2 fail (r8-picture-turn 22, 34), from c4/c6 counts; this topic's rows match.

**Commits:** 001ab72cd, ee70e8f7f, plus this report.

**Second reader, first:** steady 82–84, stuck 40–44, steady 72, steering 46.

## For the walk order
- R1: a reply that answers "mushkil" by name (forms by kind).
- steering 56: "Ab tumhari baat sunti hoon." after help, with the question unsaid.
- stuck 40: "Apna jawab tum khud bolo." after a help that already asks the card's question.
- thenHelpOtherBoard stuck 42/44 (true: the remediation board is under them). pointNoFit 7, vpcWhole 2, cardNoFit steady 72 ("Achha, ab aage chalte hain."), returnColdAfterVerdict offtopic 44.
- `asidePark` rotated into a first park: now true there too.
- 4.14 K1 values left by the author.
