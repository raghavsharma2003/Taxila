# Third read, round d39: c5-maths-ch02-t03 (live)

I heard the diff `2d5108045..e2aec790f`. The walk is at `/tmp/claude-0/s/024893540977/scratchpad/d39/r3-c5-ch02-t03/dry`:
walk and check-run exit 0, and the files were put back. The checker exits 0 in plain, `--standard` and `--d36`. Unreached
paths were driven (`.../r3-c5-ch02-t03/drive/`).

## Findings

**A1. `s2.explain[2].ask.simpler` (steady 36, steering 56, driven `e3hpic` 24).**
- The screen held is the 0-to-1 line in 6 gaps, with only "1/3" marked, at tick 2.
- "chaar barabar hisson mein baanto" cannot be done on it. The quarter points fall at 1½ gaps, which are not drawn. Only a
  child who already knows that two quarters make a half reaches the middle.
- The parts she can see are the six gaps. Read on them, "0 se do hisse aage chalo" lands on mark 2, the named wrong answer.
  Steering 56 says it right after a third "2".
- It no longer says the key. "ginkar dhoondo" counts to "teesra", which the accept list takes (R3 not tripped).
- At steady 36 the re-ask follows at once: the line has "chaar hisse" and then "6 gap", and "0 se ginkar" is said twice.
- What it must do: give an action she can do on the six drawn gaps (or on the 6-part picture strip), end on the mark,
  not say what 2/4 equals, and not be the `whyAlt` again.

**C1. `s3.remediation[0].then.simpler`** (driven `rem0three` 42, `rem0none` 42; three unshaded strips).
- It can be followed in one hearing. It names 1/3 and multiplies as `then.why` does, and it is true of the screen.
- "upar paanch nahi" leaves her to work out that the top is 4, which is the 4/12 she is then sent to check.
- It still follows the reason for "3" ("teen guna"), the second reader's C1.

**Steady 84: cured.**
- "Upar 2 × 2 = 4 hua, toh neeche bhi 7 × 2 = 14" is true over the posing 7-part strip and claims nothing about it.
- A child who got it wrong has her mistake named first: "9" at `whyAlt` (`c3nine` 56), "7" at its reason (`c3seven` 56).
- The told turn (`c3nine` 64) says the doubling and 14.
- The "7" child's next helps (60, 62) are about the add-1 gap, not her mistake. That is the walk's help rotation
  (`thenHelpOtherBoard`, pending).
- The changed `sayAlt` at 60 is true of 3/4.

**`s1.remediation[0].sayAlt`** (stuck 42): "Do naam, par mark ek hi hai." is true.

## Second reader's rows

| Row | Now |
|---|---|
| A1 s2 e3 `simpler` tells | Cured by something worse (A1) |
| B1 4/14 answer board | Cured (steady 84) |
| B2 rem[0].then.simpler | Cured (C1) |
| C1 "teen guna" then multiplier | Not cured |
| C2 colour on a line | Cured (stuck 42) |
| C3 "lagbhag poori patti" | Cured (`c3nine` 60) |
| C4 rope `pointAlt` | Left |

For the walk order: "Ab tum batao." added after a wording's own "batao" (`rem0three` 42).

**Ready for a judged run: no.** A1 (`skills[1].explain[2].ask.simpler`) stands in the way.
