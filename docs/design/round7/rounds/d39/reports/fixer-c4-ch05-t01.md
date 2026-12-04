# Fixer, round d39: c4-maths-ch05-t01 (live)

All the fixes are in commit `0e2dc371d`. Walk rows are from my walk after the fixes.

| # | Field | Old → new | Heard |
|---|---|---|---|
| A1 | s1 `yourStep.pictureBoard`, `pictureCaption` | shade-grid 3×5 shade 3, "Pehli qatar ki teen pencil rang di: teeno group ko ek-ek mili" → `equal-groups@1` {groups 3, each 1, showSum false}, "Pehli baari mein teeno group ko ek-ek pencil mili. Baaki pencil bhi aise hi baari-baari baanto." | No child asks for it. The caption is true of 3 groups of 1. |
| B1 | s1 `workedExample.board` / `viewCaption` / `simpler`; `yourStep.board` | shade-grid 5×3 → `compare@1` {Kul pencil: "15 pencil" / Chahiye: "15 ka 1/3"}. Caption: "…doosri taraf likha hai ki unmein se kitni chahiye…". Simpler: "Board par likha hai: 15 pencil, aur chahiye inka 1/3…". `yourStep.board` and its viewCaption are removed, so the own step is asked over the worked board (check.mjs allows this since d35). | Steady 68 and 70 are said over the compare board, and every sentence is true of it. Steady 72 closes over equal-groups 3×5. |
| B2 | s1 e3 `whyAlt` | "2/1 mein neeche bina rang wala 1 tukda gaya…" → "ek aur tukda rangne ke baad bina rang ka 1 tukda bachega, aur 2/1 mein neeche wahi gaya; par…" | stuck 36, steering 28 |
| B3 | s3 e2 `whyShort` | "4 wala kam tukdon mein kata, toh uska tukda bada" → "1/4 wala tukda bada: woh pizza kam tukdon mein kata" | steady 88 |
| B4 | s3 `we.why`; s1 `we.why` | "har bade tukde par 6 wali ke 2 chhote tukde aate hain" → "har ek par 2, yaani 4". The old reason was dropped by the 75-word cap, so only a short one fits. "5 barabar tukdon mein se 2 bache; neeche…" → "plate par 2 tukde bache, aur poori barfi ke 5 tukde the" | Steady 96 now says "…kyunki har ek par 2, yaani 4". Stuck 50 now says it. Steady 34, offtopic 46 and steering 42 say it too. |
| B5 | s3 e2 `whyAlt`; s1 `remediation[0].then.why` | "6 se pata chalta…patla hota hai" → "board par 6 wale pizza ka ek tukda aur 4 wale pizza ka ek tukda saath rakh kar dekho; jo zyada jagah gherta hai, wahi bada tukda hai". The roti close: "do tukde barabar hon tabhi…" → "board ki doosri roti do barabar aadhon mein hai, aur bada tukda us aadhe se zyada jagah gherta hai". | Steady 86 is said over the two pizzas. The roti close is said over its answerBoard (Roti + Barabar) at steady 50, stuck 54, offtopic 20 and steering 48. |
| B6 | s2 `remediation[0].sayAlt` | The 0-rule and "shuru ke 5…bache 4" → "Socho, 4 dost ek dibbe ke laddoo barabar baant lete hain…woh 1/3 nahi ban jaate." | No child reaches it. |
| B7 | `wrap.ack` (R1) | ack[1] → "Hmm, theek hai, samajh gayi." (a noting word, no thanks). ack[2] → "Achha, theek hai." (either). ack[0] keeps the thanks. | steady 108 |
| B8 | s1 `remediation[1].simpler` | "Fraction ko neeche se upar padho…Har jawab…" → "Ek aur tareeka: khaye hue aur bache hue tukde jod do. Board par rangin aur bina rang ke tukde milkar 10 hain; fraction mein neeche yahi jod jaata hai." | Stuck 32 is said over its own 10-piece board (pages 0 → 25 fraction-parts → 176 card). |

**C findings fixed:** the s2 hook now says "do bhai-behen" instead of "tum do". "kat-ti" is now "katti". `asidePark[2]` is now "{aside} ki baat main yaad rakhungi; yeh kaam hote hi karenge.": it matches KEPT_PARK, makes no "zaroor" promise, and is true at a first park. **C findings left:** the frame that runs through s1 and s2; the two same-colour laddoo cells; the rope shown as a circle; the e1 simpler; the Hindi forms that sit near the reask.

**Keys re-solved, all unchanged:** pencil step "teen barabar group" (the board is neutral now), yourStep 5 (15 ÷ 3), 2/3, 1/4, "aadhe se zyada", Pinky (2 + 2 = 4 pieces, so 2/4), 1/6, 2/5, 4.

**Boards for the closing builder (R5):** the s1 worked board changed from shade-grid to compare. The yourStep board (shade-grid) was removed. The picture changed from shade-grid to equal-groups. Two tests pin these counts:
- `tests/r8-picture-turn.test.mjs:99`: compare@1 changes from 0/1 to 0/2 and shade-grid@1 from 1/6 to 1/4. The measured@1 change from 21/22 to 22/23 is not mine.
- `tests/r8-picture-turn.test.mjs:369`: c4-maths-ch05-t01 now has "compare@1 → none" 2 and "shade-grid@1 → none" 2, where it had 4. The angle@1 and shape@1 changes are c4-ch01-t02's, not mine.

**Checks:** the checker passes plain, `--standard` and `--d36` with 0/0/0, the same as before. `--all` exits 0. The walk exits 0, and `check-run` exits 0 with every gated predicate 0. The pending list is identical to the before-walk. Paths are the same length in all four children. The other changed rows are only the walk's verdict-frame rotations. The two test files fail only on the lines above; the other two test files pass.

**Second reader, hear first:** steady 68, 70, 72, 86, 88 and 96; stuck 32, 36 and 50; steady 50. Also the unwalked pencil picture turn.

## For the walk order
- A goodbye reply that hears "mushkil" by name (R1). The first wrap turn picks its form by the seed.
- The thenHelpOtherBoard predicate is pending at stuck 30 and 32 and at steering 18. This is the walk's help at a then-card in the remediation's wording, said over the remediation's own board.
- K1 values (order 026, 4.14), as left by the author.

## Second pass (after the second reader, reread-c4-ch05-t01.md)
I heard each fix in a driven walk, using the reader's own drive file (drive + drive3).
| # | Field | Old → new | Heard |
|---|---|---|---|
| B1 | s3 `we.why` | "har ek par 2, yaani 4" → "do bade tukdon par 2-2, yaani 4" | s3-own-told 58, said alone: "Do bade tukdon par 2-2, yaani 4." Steady 96 is now 73 of 75 words and the reason is said. |
| B2 | s2 `yourStep.simpler` | "Pencil ek-ek karke 3 group mein rakho… ek group gin lo." → "Pehle chhoti ginti se socho: chhe pencil teen barabar group mein jaayein, toh har group mein do, kyunki teen dooni chhe. Ab 15 pencil ke liye bhi aise hi socho." | pw-own-give 34, pw-own-clar 34, pw-step-wrong 38 and pw-own-3 38. It is said over the compare board and asks for no count over the screen. |
| B3 | s2 `we.simpler` | "…Pehle yeh tay karenge ki pencil ke group kaise banenge." → "…1/3 matlab teen barabar group mein se ek; ab dhoondhna hai ki ek group mein kitni pencil aayengi." It does not say 5. | pw-own-give 36, pw-own-clar 36 and pw-step-wrong 40; it is heard only at the own step. |
| C1 | s2 `remediation[0].sayAlt` | "Uske laddoo 4 mein se ek dost ke the, 1/4" → "Laddoo 4 doston mein barabar bate the, toh usko saare laddoo ka 1/4 mila" | s2-rem-sayalt 44 |
| C3 | s2 `we.viewCaption` | "Board ke ek taraf kul pencil likhi hain, 15; doosri taraf…" → "Board ke baayein khaane mein likha hai 15 pencil, aur daayein khaane mein likha hai ki unmein se kitni chahiye." | A view request; no walk row reaches it. |

C2 is left for the walk order: step 1 names no wrong answer for "3-3 group".

**Checks:** the checker passes plain, `--standard` and `--d36` with 0/0/0, and `--all` exits 0. The walk exits 0, and `check-run` exits 0 with every gated predicate 0. The pending list is unchanged. Path lengths are unchanged. The driven lessons also have the same lengths as the reader's runs. Keys are unchanged.

**Second reader, hear first:** s3-own-told 58, pw-own-give 34 and 36, and steady 96.
