# Third read, round d39: c5-maths-ch02-t03 (live)

I heard the diff `2d5108045..e2aec790f` of the script. The walk is at `/tmp/claude-0/s/024893540977/scratchpad/d39/r3-c5-ch02-t03/dry`.
Walk and check-run exit 0, and the regenerated files were put back. The checker exits 0 in plain, `--standard` and `--d36`.
Paths no walk child reaches were driven with `--drive` (`.../r3-c5-ch02-t03/drive/`).

## Findings

**A1. `s2.explain[2].ask.simpler` (steady 36, steering 56; driven `e3hpic` 24).**
- The screen held is the 0-to-1 line in 6 gaps, with only "1/3" marked at the second tick (`screen.counts`: 6 gaps, 7 ticks).
- It asks her to cut that line into four equal parts. Quarter points fall at 1½ gaps, which are not drawn, and she cannot
  mark them. Only a child who already knows that two quarters make a half lands at the middle, and that is the step the
  help is meant to give her.
- The parts she can see are the six gaps. Read on them, "0 se do hisse aage chalo" lands on the 1/3 tick, mark 2, which is
  the card's named wrong answer. Steering 56 says it straight after a child's third "2".
- It no longer says the key. Its last step, "woh mark 0 se ginkar dhoondo", counts to "teesra", which the accept list takes,
  so R3 is not tripped.
- At steady 36 the re-ask follows at once: "…chaar barabar hisson mein baanto… 6 gap wali is line par 0 se ginkar…". In one
  breath the line has four parts and six gaps, and "0 se ginkar" is said twice.
- What it must do: give an action she can carry out on the six drawn gaps (or on the 6-part picture strip), end on the
  mark, not say what 2/4 equals, and not be the `whyAlt` again.

**C1.** `s3.remediation[0].then.simpler` (driven `rem0three` 42, `rem0none` 42; over three unshaded strips of 9, 12 and 12).
- It is two sentences and can be followed in one hearing.
- It names 1/3 and multiplies as `then.why` does, and it is true of the screen.
- "upar paanch nahi" leaves her to work out that the top becomes 4. That is 4/12, one of the "baaki dono" she is then
  sent to check.
- It is said straight after the reason for "3" ("theek teen guna"), which is the earlier C1 and is still there.
- The walk then adds "Ab tum batao." after the sentence's own "batao" (the walk's, R4).

**Steady 84 and the told answer.** Cured. "Upar 2 × 2 = 4 hua, toh neeche bhi 7 × 2 = 14" is said over the posing 7-part
strip and claims nothing about it.
- For a child who got it wrong it is enough. A child who says "9" hears her adding named at `whyAlt` (`c3nine` 56), and a
  child who says "7" hears her unchanged 7 (`c3seven` 56).
- The told turn (`c3nine` 64) says the doubling and 14, then returns to 3/7 and 4/8.
- The "7" child's next two helps (60, 62) speak of the add-1 gap, not her mistake. That is the help rotation's
  (`thenHelpOtherBoard`, pending). The changed `sayAlt` there ("rang patti ke aadhe se kaafi aage tak hai") is true of 3/4.
  "teesri patti" is true beside the two strips.

**`s1.remediation[0].sayAlt`** (stuck 42): "Do naam, par mark ek hi hai." is true, and the line is not given colour.

## Second reader's rows

| Row | Now |
|---|---|
| A1 s2 e3 `simpler` tells the answer | Cured by something worse: it no longer tells, but on the line held it cannot be done and leans to "2" (A1 above) |
| B1 s3 rem[1].then answer board titled 4/14 | Cured: board removed; close true over the posing strip (steady 84) |
| B2 s3 rem[0].then.simpler hard to follow | Cured (C1 above for what is left) |
| C1 "teen guna" then multiplier check | Not cured (left) |
| C2 colour on a line | Cured (stuck 42) |
| C3 "lagbhag poori patti" | Cured (driven `c3nine` 60) |
| C4 rope `pointAlt` | Left |

For the walk order: a help wording that ends on its own "batao" followed by "Ab tum batao." (driven `rem0three` 42).

**Ready for a judged run: no.** A1 (`skills[1].explain[2].ask.simpler`) stands in the way.
