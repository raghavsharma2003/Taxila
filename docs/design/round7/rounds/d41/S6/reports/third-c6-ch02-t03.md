# Third read: c6-maths-ch02-t03, round d41 S6

Second pass 19d7582a (diff from 5658a989).
- Walk and drives: `/tmp/claude-0/s/046805458998/scratchpad/S6/r3-c6-ch02-t03/`. Rc 0/0, 0 gated; 16 pending rows, the walk's.
- Checker: `--standard` and `--d32` to `--d35` exit 0. Plain and `--d36` show only the 8 M1 rows. `--all` exits 0. G4: 0 breaches.
- classifyFast on 98 forms: no right form marked wrong, no wrong form marked right. 26 right forms go to the model grader.

## Re-solved
- **s1 step:** any arm; the confirm is true for CB (steady 23-24).
- **s1 own step:** "doosri arm", the one fair answer. Nothing earlier tells it.
- **JKL step:** daayein. The held board decides it: KL is the labelled horizontal arm, drawn going right from K (steady 48).
- **JKL own step:** 70 (right-0 scale; the narrow angle fits too). A child who says "110" hears m-wrong-scale (steady 51-52).

## B
**B1. s1 own step: the told answer does not name the measure** (stuck 39-40).
- After her third "shayad wahi", stuck hears only the `why`: "Angle BCD ka ghumaav baseline wali arm se shuru hokar doosri arm tak jaata hai."
- She was asked where the naap is read. She is never told that it is read at the other arm, and no close follows on her path (LESSONS).
- The `why` must say that the measure is read at the other arm, and why.

**B2. s1 own step: help after a wrong answer repeats the idea** (drive s1own-wrong 11-14).
- She says "usi arm ke paas" and hears the named wrong's `why`: "…naap wahan padhna hai jahan woh ghumaav poora hota hai."
- Then the `simpler`: "…Socho, woh ghumaav kahan jaakar poora hota hai." It is one rule reworded; `whyAlt` shares the frame too.
- The `simpler` must give another way in.

## C
- Steady 24 says "ek arm" twice in one breath.
- Two invited forms go to the model grader: "doosri arm tak" (from the own step's `simpler`) and "daayein haath" (from the JKL `hindi`).
- The JKL own step's `prompt` and `hindi` speak no numbers. 70 and 110 are said in the problem the turn before (R10, strict).
- The `answerViewCaption` says "kona"; elsewhere the lesson says "seedha kona".

## Second reader's rows

| row | verdict | walk |
|---|---|---|
| B1 | cured; the new card brings my B1 and B2 | steady 24, stuck 40 |
| B2 | cured | steady 24, offtopic 18 |
| B3 | cured: the board decides the step; the own step leaves side → scale → 70 | steady 48-52 |
| B4 | cured | steering 44, 48; offtopic 24, 28 |
| B5 | cured | classifyFast |
| C | cured | steady 26, stuck 32 |

**For the walk order (R4):**
- ownStepWorkedHelp at stuck 38, s1own-wrong 16 and jkl-stuck 34: placement help said at a question about reading.
- s1own-wrong 14: the help turn ends "Ab tum batao".

**Ready for a judged run: no.** B1 and B2, both in s1's own step: `yourStep.why` and `yourStep.simpler`.
