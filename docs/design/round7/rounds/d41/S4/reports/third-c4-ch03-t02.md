# Third read: c4-maths-ch03-t02 (d41 S4, staged)

I heard the script's diff across 925269a35 (the fixer's second pass) against its parent. My walk is in
`/tmp/claude-0/s/270297527662/scratchpad/d41/r3-c4-ch03-t02/`: matrix rc 0, check rc 1. The only gated rows are
steering 16 (`noPictureThenBoard`, `pictureDrawn`), which are the walk's under M4. The checker exits 0 in all three
modes and with `--all`. I drove the paths the four children do not take; those drives are `d/`, `d2/` and `d3/` in the
same folder.

## Solved again
- s1: 9, 13, 17, 21 goes up by 4 each time, so the step is 4 and the next number is 25.
- s3: 2 + 7 = 9, then 23 + 7 = 30. The next one, 37, is past 31.
- The named wrong answer "24" at the own step reaches the calendar-plus-one remediation (`s3-own24` 44), and she hears
  her own mistake.

## A
**A1. The s3 `problemAlt` leads her away from the step's question.**
- Drive `s3-pn-pic` 44: she says "pata nahi", then "drawing karke samjhao".
- She hears: "Board par pehla Tuesday, 2 tareekh, aur mahine ke 31 din likhe hain. Socho, mahine ka aakhri Tuesday kab
  aayega. Ab tum batao…"
- The step asks for the Tuesday after the 2nd (key 9). "Aakhri Tuesday" leads her to 30, which the step refuses (R3).
- What it must do: end on the step's own question, or on nothing past the board.

## B
**B1. The new s1 worked numbers half-answer c1.**
- c1's pattern A is 5, 9, 13, 17. One turn earlier, the worked example showed that 9 → 13 → 17 goes up by 4.
- c1's reason "A ka har kadam 4 ka hai" then repeats the close "har kadam 4 ka hai" (steady 26 → 30, offtopic 36 → 42,
  steering 26 → 28).
- What it must do: use worked numbers that share no run and no step size with c1 (R7).

**B2. The s1 `problemAlt` at the step points at the next-number blank.**
- Drive `s1-pn-pic` 10 and offtopic 26: "…uske aage agle number ki jagah khaali hai. Ab tum batao…"
- The step asks the step size (4). Filling the blank gives 25, which the step refuses.
- What it must do: point at the steps between the numbers.

## C
- The worked close says 25 twice: "agla number 25 hai, kyunki har kadam 4 ka hai, toh 21 ke baad 25" (steady 26).
- The s3 step `simpler` says "agle din nahi" to a child who said "pata nahi" or asked for a picture (drive `s3-help3`
  42, `s3-pic` 42).
- The new `targets` and `wrongIfMis` "3" on the s3 step are never read, because an asked step is quick only. The answer
  "3" is just told the step (drive `s3-three` 42). This is a row for the walk order.
- In stuck 21 and steering 23 the child answers "5" at the s1 step, which is asked in the same turn as the e2 reason
  "har baar 5 jodne". The ordering is the walk's.

## The second reader's rows
| Row | Verdict | Where heard |
|---|---|---|
| A1 s1 step key said and drawn | cured: the 4 is said nowhere before the question, and compare@1 draws "?" (steady 22 from char 120). The new numbers cause B1 and B2 | steady 22, stuck 20, offtopic 22, steering 18 |
| A2 s3 step help leads to 6 | cured: `simpler` and `reask` both lead to 9 (drive `s3-help3` 42) | `s3-help3` 42, `s3-pic` 42 |
| B1 s3 step repeats its turn | cured: after 12 + 7 = 19 it asks a new date | steady 70 → 72 |
| B2 s3 close's reason | cured: "30 + 7 = 37 hota…", said over 2, 9, 16, 23, 30 | steady 74, `s3-help3` 48 |
| B3 s2 rem[1] `simpler` | cured: the gaps 10 → 13 → 17 do change. Not reached; it is the then-card's third rung | by hand |
| C calendar answer boards | not cured (`--d36` is still pending on s3 c1 and c2) | steady 74 to 78 |
| C s3 board lists the Tuesdays | cured | steady 70 |
| C e2 scale of 3 marks | not touched | steady 18 |
| C teach-back "81 se" | cured | steady 88 |

The goodbye forms (`wrap.ack`) did not change in this pass.

Ready for a judged run: no. A1, B1 and B2 stand in the way.
