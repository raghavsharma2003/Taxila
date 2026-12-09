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

## Second pass

The second reader's report is reread-c6-ch02-t03.md (a95339da: 0 A, 5 B). The walk is `/tmp/claude-0/s/046805458998/scratchpad/S6/author-c6-ch02-t03/fix3/`.

| row | fixed (fields by card id) | walk |
|---|---|---|
| B1 | s1 workedExample.yourStep asks something new about placement: "Angle ka naap usi arm ke paas padhoge ya doosri arm ke paas?" (key "doosri arm"; wrongAnswers "usi arm", with its own why). prompt, key, accept, simpler, why, reask, hindi, whyAlt and answerViewCaption are new; answer, why and find are updated, and the close's "ginti ek arm se" is gone (C) | steady 24, steering 38, offtopic 18 |
| B2 | s1 steps[1].ask.right: "Theek, ek arm ke upar: CD ho ya CB, dono chalti hain." whyAlt says "CD ya CB, koi bhi". The own step no longer moves the baseline. steps[1].simpler no longer opens with the key (C) | steady 23-24 ("arm CB par") |
| B3 | s2 workedExample: the problem no longer says KL's direction. steps[1] asks it from the board ("Board par baseline wali arm KL kis taraf jaati hai?", key daayein). The own step "Ginti baseline wali arm ki taraf ke 0 se hoti hai. Toh angle JKL kitne degree ka hai?" leaves the child to tie KL's side to its scale and to 70. simpler, reask, hindi, givens, problem and steps[1] (do/result/why/told/simpler/ask) are changed; the simpler gives the method, not the number | steady 48-54 |
| B4 | s1 remediation[1].say: "Lambi arms sirf door tak jaati hain, ghumaav nahi badhaatin. Bada protractor bhi…" (no longer the c2 simpler's frame) | steady 16, steering 44 |
| B5 | The new s1 own step's forms: "doosri", "doosri arm ke paas", "doosri par", "the other arm" read correct; "usi par", "usi arm ke paas", "baseline wali" are its named wrong answer. s2 step "daayein haath ki taraf" added. G4: 0 breaches | classifyFast `cls3.mjs` |
| C | s1 remediation[2].say no longer answers the then-card ("…vertex par wahi point aata hai, koi doosra hissa nahi"); s3 e2 hindi "aakar milengi" → "milengi" (the chapter rule read "aakar" as shape). "G ko" in the s3 answer stays "point ko": the answer board does not write G alone (d35 rule 1). rem0 simpler's unlettered point stays (it is true of the board) | |

**Re-solved:** s1 step (any arm), s1 own step (doosri arm), s2 step (daayein), s2 own step (70).

**Checks:**
- Checker: `--standard` and `--standard` with each of `--d32` to `--d35` exit 0; plain and `--d36` show only the 8 M1 rows. `--all` exits 0.
- G4: 0 breaches.
- Walk fix3: matrix 0, check 0, 0 gated rows; 16 pending (pointNoFit 7, thenHelpOtherBoard 5, returnColdAfterVerdict 3, ownStepWorkedHelp 1).
- Four tests: 57/58. The failure is d32-lists (M14).

**For the walk order (R4):** at stuck 38, the s1 own step's third help is the worked problem's simpler (ownStepWorkedHelp). Making it true at the own step would tell the step's key.

**Rows a third reader should hear first:**
- steady 22-24, stuck 30-40, offtopic 14-18: s1's example and its new own step.
- steady 48-54: JKL with the board-decided step.
- steady 16: rem1 say.

## Third pass

The third reader's report is third-c6-ch02-t03.md (f3b7355f: 0 A, 2 B). The walk is `…/author-c6-ch02-t03/fix4/`; the drives are in `…/author-c6-ch02-t03/drv3/`.

| row | fixed (s1 workedExample) | heard |
|---|---|---|
| B1 | `yourStep.why`: "Angle BCD ka naap doosri arm ke paas padhte hain, kyunki ghumaav baseline wali arm se shuru hokar wahin poora hota hai" | drive s1own-hedge: after three "shayad wahi", the told answer names the measure and the reason |
| B2 | `yourStep.simpler` is a new way in: "Darwaza kitna khula hai, yeh chaukhat ke paas nahi, darwaze ke khule palle ke paas dekhte hain." `whyAlt` is a new frame: "Baseline wali arm par toh ginti abhi shuru hui hai; wahan kuch gina hi nahi gaya." The named wrong's why is unchanged | drive s1own-wrong: why, then door, then the worked simpler (the walk's), then "doosri arm", correct |
| C | `steps[1].ask.right` → "Theek: CD ho ya CB, dono chalti hain." ("ek arm" now once in the turn); `yourStep.accept` + "doosri arm tak"; s2 `steps[1].ask.accept` + "daayein haath"; `yourStep.answerViewCaption` says "halke seedhe kone". The JKL R10 C is left as it is (the numbers are in the problem, said the turn before) | drives s1own-right and s1own-tak: correct |

**Drives** (`--drive`, dry):
- s1own-hedge ("shayad wahi" ×3): the reask, then a return to the card, then the told why (B1).
- s1own-wrong ("usi arm ke paas", then "usi par" ×2): each is read as the named wrong answer; the helps are the named why, the door simpler and the worked simpler.
- s1own-right ("doosri arm") and s1own-tak ("doosri arm tak"): correct, then the close.

**Checks:**
- Checker: `--standard` and `--standard` with each of `--d32` to `--d35` exit 0; plain and `--d36` show only the 8 M1 rows. `--all` exits 0.
- G4: 0 breaches. Neither added form could be said by a child with the wrong answer: "usi"/"baseline wali" is the wrong side, and "baayein" is JKL's wrong side.
- Walk fix4: 0/0, 0 gated rows; 16 pending (the walk's).
- Four tests: 57/58. The failure is d32-lists (M14).
