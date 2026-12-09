# Fixer report: c6-maths-ch02-t03 (c6-ch02-t03), round d41 S6

The reader's report is reader-c6-ch02-t03.md (7375cfca, script at baecee0d). This pass applies the orchestrator's decisions on A1, B1-B8 and Q2, and M16-M18. The last walk is `/tmp/claude-0/s/046805458998/scratchpad/S6/author-c6-ch02-t03/fix2/`.

| row | fixed (fields by card id) | walk |
|---|---|---|
| A1 | Every scale reading is now a supposition ("Protractor rakho, toh…"): s2 e2 prompt, reask, hindi; s2 e3 prompt, reask, hindi; s2 c2 prompt, reask, hindi; the s2 worked problem | steady 44, 46, 48, 58 |
| B1 / Q2 | s1 worked is now angle BCD and stops at placement: told vertex C, asked "baseline kahan" (any arm accepted; the arm comes from the board), own step "Kya centre mark C par hi rahega?" (haan). JKL is now s2's worked example: the asked step is "Board par dekho: kaunsa 0?" (the board's arm KL decides), the own step reads 70 off the stated scale. The clock example is gone. s2 e2's point is cut; its card is decided by the board's narrow angle and no longer says "patla". The s1 bridge and its simpler now say numbers come next | steady 22-24, 48-50; stuck 30-34 |
| B2 | s3 worked: the told step says "centre mark H par, baseline HK par, aur daayein 0 se 125 par point G"; the board item is "daayein 0 se 125 par"; the answer is "point ko vertex H se jodne par angle GHK banta hai…"; the answer board draws vertex H | steady 68-70 |
| B3 (M16) | accept forms added: s1 e3 barabar/same/dono barabar; s1 c1 M/M par; s1 c2 "haan, rehta hai", "rehta hai", "40 hi", "wahi rehta hai"; s2 c2 35/35 degree; s3 c2 ED; s1 rem2 then "alag aayega"; s3 own step "zyada khula". The named wrong side was widened (s2 c2 "145", rem1 then "20", s3 own step "sankra"). G4 wall: 0 breaches | classifyFast (`cls.mjs`, `cls2.mjs`) |
| B4 | s1 rem1 say names arm length: "Degree ghumaav naapti hai, arms ki lambai nahi…" | steady 16 |
| B5 | s1 rem0 say no longer gives c1's verdict. s1 rem2 simpler, then.prompt, why, whyShort, whyAlt, reask, hindi and answerViewCaption no longer name "centre mark". s3 rem0 then is now "Kya angle sahi bana?", key nahi (no longer e1's daayein) | steady 72-74 |
| B6 | the help now ends on a statement and the walk's reask asks the card's own question: s1 e3, c1, c2 and rem2 then simplers; s3 c2 simpler; the s2 own-step simpler is gone with the clock | stuck 50 |
| B7 | s1 e1 pointAlt and rem0 sayAlt now reach the vertex; rem0 simpler is "dono arms jis point par judti hain", not the middle letter again | |
| B8 | pictures of another case: s2 c1 is 30/150, s2 rem0 then 80/100, s3 c1 20/160. Captions say "do seedhi lines ek doosre ko kaat-ti hain", not "crossing". The s3 own step and the rem0 then-card show a right angle | |
| C | "pankhudiyan" → "blade"; s3 "protractor ka centre" → "centre mark"; s1 e3 copy/blackboard arms short/long; s3 rem1 accepts no "TU" order; wrap.covered states the ideas; s2 e2 why is no longer "patla → daayein scale"; rem1 then P is now 20° (35 was s2 c2's accept form) | |

**Re-solved:** s1 worked (step: an arm; own step: haan), s2 e2 (50, from the narrow board angle), s2 worked (daayein; 70), s3 worked (H; chauda), s1 rem1 then (Q), s1 rem2 then (nahi), s3 rem0 then (nahi), s3 c2 (nahi). By eye (M15): s2 c2 (35°) and s2 e2 (50°).

**Checks:**
- Checker: `--standard` and `--standard` with each of `--d32` to `--d35` exit 0; plain and `--d36` show only the 8 M1 rows. `--all` exits 0.
- G4 (g4.sh): ok, 0 breaches.
- Walk fix2: matrix 0, check 0, 0 gated rows; 16 pending (pointNoFit 7, thenHelpOtherBoard 6, returnColdAfterVerdict 3).
- Four tests: 57/58. The failure is d32-lists (M14).

**Replies the grader marks wrong (M16):** s1 rem1 then "55" (Q's measure) stays out of accept, because the posing board draws 55° (W9 no_reveal).

**Rows a second reader should hear first:**
- steady 22-24 and stuck 30-34: s1's new placement example.
- steady 44 and offtopic 52-60: s2 e2 by eye, and its sadak pointAlt.
- steady 48-54: JKL as s2's example, then rem0.
- steady 58-60: s2 c2 as a supposition.
- steady 68-74: s3's example and the new rem0 then-card.
- steady 16: rem1 say.
