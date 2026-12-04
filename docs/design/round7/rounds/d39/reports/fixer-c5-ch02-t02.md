# Fixer: c5-maths-ch02-t02 (round d39)

Rows refer to my own offline walk after the fix (scratch `fx-c5-ch02-t02/dry`).

| Reader's B | Done |
|---|---|
| Worked `simpler`, stuck 40: "pehli/doosri" against the board | Fixed. "ek chocolate do bachchon… doosri aath… Sana pehli wali…" → "Rahul wali chocolate aath bachchon mein barabar bati, aur waisi hi Sana wali do bachchon mein. Rahul aath mein se ek hai, Sana do mein se ek…" (board order: 8 on top, then 2). Heard at stuck 40. |
| s1 c2 picture shows nothing new, offtopic 26 (and s1 c1, s3 c3) | Fixed with three `pictureBoard`s (R5). c2: `wholes@1` as bar, three unshaded strips (12, 6, 3), "Yeh teen ek jaisi patti hain, har ek wahi poora, alag-alag ginti ke barabar hisson mein kati. Teeno ka ek-ek hissa dekho." Heard at offtopic 26, unit `s1:c2#picture`. c1: two `wholes@1` rotis (10, 5) unshaded, "Yeh dono ek jaisi roti hain, ek zyada hisson mein kati aur ek kam mein…". c3: two `wholes@1` pizzas (7, 9), 1 part shaded in each, "Har pizza mein rangeen hissa woh ek hissa hai jo kam hai." c1 and c3 are not reached in the walk. |
| s2 c1: the help teaches same-size parts, the reason uses the half | Fixed: the card now uses one method, the half. `whyAlt` → "…ginti se faisla nahi hoga. Dono ko aadhe cake se milao: dekho kaun theek aadhe par hai aur kaun aadhe se aage." (steady 76). `simpler` → "Aadha cake socho: 10 hisson wale cake mein aadha 5 hisson par aata hai, 5 hisson wale mein dhai hisson par. Dekho, wahan liye hue hisse aadhe se aage jaate hain ya nahi." `viewCaption` → "…Dono patti ka aadha beech mein hai; dekho har patti mein beech tak kitne hisse aate hain." The last two are not reached. |
| s1 `remediation[0].simpler` stops before its consequence, steering 22 | Fixed: "…hisse kam hon ya zyada; isliye ek hi cheez ke jitne zyada hisse, har hissa utna chhota." (steering 22). It does not name the key, 1/11. |
| Shared frame: s2 `checks[2].simpler` / `remediation[2].then.simpler` | Fixed in the then-card: "Bottle ke aakhri ghoont ki tarah, har patti mein ek aakhri hissa bina rang ke rahega; dekho kis patti ka woh aakhri hissa chhota hai, jo 8 mein kati uska ya jo 10 mein." Not reached. |
| s1 e1 `simpler` gives nothing towards the question, stuck 12 | Fixed: "Rangeen hissa chaar baar lagao toh poori patti banti hai; isliye woh 1/4 hai. Jo hissa 8 baar lagane par patti bhare, use is rangeen hisse ke saamne socho." (stuck 12, over the 4-part bar). |
| s3 e4 accepts "aadha", steady 95 | Fixed: the `why` now opens "aadha yaani 2/4; use 1/8 ke gap mein badlo toh 4/8 banta hai, …" (steady 96). |
| `wrap.ack[1]` praises | Fixed per R1: "Theek hai, samajh gayi; tumne poori koshish ki." → "Theek hai, jo tumne kaha, samajh gayi." (noting word, no thanks; steady 120). `[2]` "Hmm, batane ke liye shukriya." → "Achha, batane ke liye shukriya." (R1: a thanks form with no opening Hmm, so it can reach a child who liked the lesson). `[0]` "Achha, sun liya maine." is kept. |

**C findings fixed:** s2 e1 point "Pehli patti" → "Is patti" (said over a single bar: steady 40, stuck 60, offtopic 38). In the ribbon simpler, "sirf" is cut (stuck 74).

**C findings left:** the s2 bridge recap, and the bottle `whyAlt` ending on the handle. The new then-`simpler` that follows it now carries the bottle back to the strip.

**Keys:** I solved s1 c1, s1 c2, s1 c3 (the 1/5 card), s2 c1, s2 c2's then-card, s1 e1, s3 e4 and the worked step again. No key or accept list changed.

**Boards changed (for the closing builder):** pictureBoards were added to s1 c1, s1 c2 and s3 c3, all `wholes@1`. P6 pictureTurn's `wholes@1` count is unchanged at 28/28.

**Checks:**
- The checker passes in plain, `--standard` and `--d36` (exit 0, the same findings as before apart from the turn-time count, which went from 45 to 44). `--all` exits 0.
- The offline walk exits 0. `check-run` exits 0 and every gated predicate is 0.
- Tests: 57 pass and 1 fails. The failure is `tests/r8-picture-turn.test.mjs` P6, where `measured@1` is 22/23 against an expected 21/22. It does not come from this script, which has no `measured@1` board.

**Commits:** `fa9359e1d` (the script), plus this report.

**For the walk order:**
- stuck 40 (`ownStepWorkedHelp`): the worked `simpler` is still said at the own step as a fourth telling.
- steering 18 and 22 (`thenHelpOtherBoard`): the roti board flips in under then-card help.
- Help turns that end "Ab tumhari baari"/"Ab tum batao" with the question unsaid: steering 22, stuck 74, offtopic 26.
- `wrap.ack`: a reply to "mushkil" by name, with a form chosen by the kind of reply.
- K1 at steady 98 is left as the reader accepted.

**Hear first:** offtopic 26, stuck 12, stuck 40, steering 22, steady 76, steady 96, steady 120.

## Second pass (after `reread-c5-ch02-t02.md`)

| Finding | Old → new |
|---|---|
| B1 s1 c2 picture strips in the key's order (offtopic 26) | `pictureBoard` wholes 12, 6, 3 → 3, 12, 6 (the card's spoken order). The caption ("Yeh teen ek jaisi patti hain, har ek wahi poora, alag-alag ginti ke barabar hisson mein kati. Teeno ka ek-ek hissa dekho.") names no order or count, so it is still true. offtopic 26, pageParts `[3, 12, 6]`. |
| B2 s2 c1 `simpler` (R3) | "…5 hisson wale mein dhai hisson par. Dekho, wahan liye hue hisse aadhe se aage jaate hain ya nahi." → "…5 hisson wale mein dhai par. Jiske liye hue hisse aadhe se aage jaate hain, zyada cake usi ke paas hai." Not reached. |
| B2 s2 c1 `viewCaption` (R3) | "…dekho har patti mein beech tak kitne hisse aate hain." → "…jiske liye hue hisse beech se aage jaayein, zyada cake usi ke paas hai." Not reached. |
| C4 `wrap.ack[1]` | "Theek hai, jo tumne kaha, samajh gayi." → "Theek hai, samajh gayi." (noting word, no thanks; true of any reply). steady 120, after "thoda mushkil tha". |
| C3 s3 c3 pizza `pictureCaption` | "…rangeen hissa woh ek hissa hai jo kam hai." → "…jo ab bacha nahi." Not reached. |

C1, C2 and C5 are left, as the coordinator directed. Every `en` was changed to match. The key and accept list are unchanged. I solved s1 c2 again on the reordered picture: 1/12, 1/6, 1/3, and the board leaves the order to the child.

Checks: the checker passes in plain, `--standard` and `--d36` (exit 0, the same findings as before). `--all` exits 0. The offline walk exits 0 and `check-run` exits 0 with every gated predicate 0.

The boards for the closing builder are still the three `wholes@1` pictureBoards, and only the s1 c2 strip order changed.
