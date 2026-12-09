# Third read: c6-maths-ch02-t03, round d41 S6

I heard the fixer's second pass, 19d7582a (diff from 5658a989).
- Walk: `/tmp/claude-0/s/046805458998/scratchpad/S6/r3-c6-ch02-t03/walk/`. Both rc lines 0, 0 gated rows. The 16 pending rows are the walk's.
- Drives, in `.../r3-c6-ch02-t03/drive/m/`:
  - `s1own-wrong`: "usi arm ke paas", then "usi par" twice.
  - `jkl-stuck`: "pata nahi" at the JKL step and at the JKL own step.
- Checker: `--standard`, and `--standard` with each of `--d32` to `--d35`, exit 0. Plain and `--d36` show only the 8 M1 rows. `--all` exits 0.
- G4: ok, 0 breaches.
- classifyFast on 98 forms across the four changed cards:
  - No right form is marked wrong, and no wrong form is marked right.
  - 26 right forms go to the model grader.

## Re-solved
- **s1 step.** The answer is any arm. Either arm is the one fair answer, and the confirm is true for CB (steady 23-24).
- **s1 own step.** The key is "doosri arm". The measure is read where the arm off the baseline meets the scale. Nothing earlier in s1 asks or tells this.
- **JKL step.** The key is daayein. The held board decides it (steady 48): the angle@1 template draws KL as the horizontal arm going right from K, with its label.
- **JKL own step.** The key is 70. KL is on the right, so the right-0 scale applies. The drawn angle is narrow, so 70 also fits by eye. A child who says "110" hears m-wrong-scale (steady 51-52).

## B
**B1. The told answer at s1's own step does not name the measure** (stuck 39-40).
- Stuck says "pata nahi, shayad wahi" for the third time.
- She hears only the step's `why`: "Angle BCD ka ghumaav baseline wali arm se shuru hokar doosri arm tak jaata hai. Ab tak samajh aaya?"
- She was asked where the naap is read. She is never told that it is read at the other arm, and no worked close follows on her path. LESSONS ("a reason said alone as the told answer") applies.
- In the first pass the `why` named the thing asked.
- What it must do: the `yourStep.why` says that the measure is read at the other arm, and why.

**B2. At s1's own step, the help after a wrong answer is the same idea again** (drive `s1own-wrong` 11-14).
- She says "usi arm ke paas". She hears the named wrong's `why`: "…ghumaav abhi shuru hi hua hai; naap wahan padhna hai jahan woh ghumaav poora hota hai."
- Next she hears the `simpler`: "Angle baseline wali arm se shuru hone wala ghumaav hai. Socho, woh ghumaav kahan jaakar poora hota hai."
- That is one rule reworded. `whyAlt` uses the same frame too ("ghumaav abhi shuru hi hua hai").
- What it must do: the `simpler` gives another way in, something to do or to look at, not the turn-ends-at-the-other-arm rule again.

## C
- Steady 24 says "ek arm" twice in one breath ("Theek, ek arm ke upar… baseline ek arm par aa gayi").
- Forms that the script's own help invites go to the model grader:
  - "doosri arm tak" (the s1 own step's `simpler` ending);
  - "daayein haath" (the JKL step's `hindi`).
- The JKL own step's `prompt` and `hindi` speak no number. 70 and 110 are said in the problem the turn before, and the reask says them (R10, strict reading).
- The `answerViewCaption` calls the tester "kona". Elsewhere in the lesson it is "seedha kona".

## Second reader's rows

| row | verdict | walk |
|---|---|---|
| B1 | cured. The new own step asks something new, but it brings my B1 and B2 | steady 24; stuck 40; drive s1own-wrong 12-14 |
| B2 | cured | steady 23-24; offtopic 17-18 |
| B3 | cured. The board decides the step, and the own step leaves side → scale → 70 to the child | steady 48-52 |
| B4 | cured. rem1 `say` and the c2 `simpler` no longer share a frame | steady 16; steering 44, 48; offtopic 24, 28 |
| B5 | cured. The old card is gone, and the new forms have no code misses | classifyFast |
| C | cured: close "ginti ek arm se" (steady 26), step-2 `simpler` (stuck 32), rem2 `say`, s3 `hindi` | |

**For the walk order (R4):** ownStepWorkedHelp at stuck 38, drive s1own-wrong 16 and jkl-stuck 34. Placing help is now said at a question about reading. Drive s1own-wrong 14: the help turn ends "Ab tum batao".

**Ready for a judged run: no.** B1 and B2 stand in the way. Both are in s1's worked example, at its own step: `yourStep.why` and `yourStep.simpler`.
