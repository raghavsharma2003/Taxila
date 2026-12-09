# Second read: c6-maths-ch02-t03, round d41 S6

The fixer's pass is 5658a989.
- Walk: `/tmp/claude-0/s/046805458998/scratchpad/S6/rr-c6-ch02-t03/walk/`. Rc 0/0, gated 0. The 16 pending rows are the walk's.
- Checker: `--standard` and `--d32` to `--d35` exit 0. Plain and `--d36` show the 8 M1 rows. `--all` exits 0.
- G4: 0 breaches.
- `wrap.ack` is unchanged and fits all five replies (R1).

## B

**B1. s1's new worked example ends on e2's card again** (steady 12-14 against 24).
- e2 asks: "baseline doosri arm QP par rakho, toh centre mark kahan rahega".
- e2's close answers it: "baseline kisi bhi arm par ho, vertex Q hi rehta hai".
- The own step asks the same with other letters: "baseline arm CB par rakh do. Kya centre mark C par hi rahega?"
- Its `simpler` repeats that close.

The own step must ask something about placement that the lesson has not already asked and answered.

**B2. A child who chooses CB is not heard** (steady 23-24).
- She says "arm CB par".
- She hears "Theek, ek arm par: jaise board wali arm CD par", then "Ab protractor ghuma kar baseline arm CB par rakh do", which is where she already put it.

The confirm and the own step must be true for either arm.

**B3. JKL's own step is answered by its own problem** (steady 48-50).
- The problem says: "daayein 0 wala scale 70, baayein 0 wala 110".
- The own step asks: "daayein 0 wale scale se angle JKL kitne degree ka hai?"
- The `simpler` says: "Jo number daayein 0 wale scale ka hai, wahi lo."
- The asked step is chained from told sentences, so the board decides nothing.

The own step must leave the child a choice that the problem's words have not already made.

**B4. Two changed fields share one frame.**
- c2 `simpler`: "Degree sirf arms ke beech ka khulapan naapti hai, arms ki lambai nahi."
- rem1 `say`: "Degree ghumaav naapti hai, arms ki lambai nahi."
- Steering hears them at 44 and 48, with the close's "lambai khulapan nahi badalti" between them. Offtopic hears them at 24 and 28.

One of the two must find another way in.

**B5. M16 misses at s1's own step** (key "haan"; `classifyFast`).
- Marked incorrect: "C par", "haan, C par", "C par rahega", "rehta hai", "haan rehta hai", "wahi rehta hai".
- These are the bare value and the short yes forms; the reask and the `simpler` invite them.

A right answer is told it is wrong. Add these forms, then run G4 again.

## C
- The s1 close says "ginti ek arm se" before s2 teaches counting (steady 26).
- The s1 step-2 `simpler` opens with the key (stuck 32).
- rem0 `simpler`, "dono arms jis point par judti hain": the board writes no letter there (steering 18).
- rem2's unchanged `say` answers the new then-card ("Kinaara vertex par ho…").
- The s3 answer says "point ko", not "G ko".

**M15 (2):** s2 e2 (50°) and s2 c2 (35°) were checked on their held boards (steady 44, 58). Each is plainly narrower than a right angle at 360 px. Both prompts point at the board and neither says the key. No other card is read by eye.

## First reader's rows

| row | verdict | walk |
|---|---|---|
| A1 | cured | steady 44-58 |
| B1 | half: s1 is cured; the JKL own step is still told (my B3), and s1's own step repeats e2 (my B1) | steady 22-26, 48-50 |
| B2 | cured | steady 68-76 |
| B3 | cured; a new miss (my B5) | classifyFast |
| B4 | cured by something worse (my B4) | steering 44-48 |
| B5 | cured | steady 4, 72-74 |
| B6 | cured | offtopic 24, stuck 26 |
| B7 | cured | stuck 6, steering 16 |
| B8 | cured | by script |
| Q2 | done | steady 48-56 |

**For the walk order (R4):**
- thenHelpOtherBoard: steady 8; steering 16, 18; stuck 40, 42, 72.
- pointNoFit: 7 rows.
- returnColdAfterVerdict: 3 rows.

**Ready for a judged run: no.** B1-B5 stand in the way: s1's worked example (own step, step-2 confirm, accept forms), JKL's own step, and the c2 `simpler` / rem1 `say` pair.
