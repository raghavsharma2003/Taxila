# Third read: c4-maths-ch03-t02 (d41 S4, staged)

I heard 925269a35 against its parent. Walk: `/tmp/claude-0/s/270297527662/scratchpad/d41/r3-c4-ch03-t02/`.
- Matrix rc 0. Its only gated rows are steering 16 (`noPictureThenBoard`, `pictureDrawn`), the walk's under M4.
- Checker rc 0 in all three modes and with `--all`.
- Drives in the same folder (`d/`, `d2/`, `d3/`).

Solved again:
- s1: 9, 13, 17, 21 adds 4 each time, so the next is 25.
- s3: 2 + 7 = 9, then 23 + 7 = 30; 37 is past 31.
- Own-step "24" reaches the calendar-plus-one remediation and hears her mistake (`s3-own24` 44).

## A
**A1. The s3 `problemAlt` leads away from the step.**
- Drive `s3-pn-pic` 44, after "pata nahi" then "drawing karke samjhao": "…Socho, mahine ka aakhri Tuesday kab aayega. Ab
  tum batao…"
- The step's key is 9. "Aakhri" leads to 30, which the step refuses (R3).
- Must: end on the step's question, or on nothing past the board.

## B
**B1. The new s1 numbers half-answer c1.**
- c1's A is 5, 9, 13, 17. The turn before has just shown that 9 → 13 → 17 adds 4.
- c1's reason "A ka har kadam 4 ka hai" repeats the close "har kadam 4 ka hai" (steady 26 → 30, offtopic 36 → 42).
- Must: worked numbers that share no run or step with c1 (R7).

**B2. The s1 `problemAlt` at the step points at the next-number blank.**
- Drive `s1-pn-pic` 10 and offtopic 26: "…agle number ki jagah khaali hai. Ab tum batao…"
- The step asks the step size; 25 is refused.
- Must: point at the steps.

## C
- The close says 25 twice: "agla number 25 hai, kyunki har kadam 4 ka hai, toh 21 ke baad 25" (steady 26).
- The s3 step `simpler` says "agle din nahi" to a child who said "pata nahi" (`s3-help3` 42).
- The new step `targets`/`wrongIfMis` "3" are never read (an asked step is quick only). "3" is simply told the step
  (`s3-three` 42). This goes to the walk order.

## Second reader's rows
| Row | Verdict, where |
|---|---|
| A1 | cured: no 4 before the question; the board draws "?" (steady 22). The new numbers bring B1, B2 |
| A2 | cured: `simpler` and `reask` lead to 9 (`s3-help3` 42) |
| B1 | cured: after 19, a new date is asked (steady 70) |
| B2 | cured: "30 + 7 = 37 hota…" (steady 74) |
| B3 | cured: the gaps 10, 13, 17 change (by hand; the then-card's third rung) |
| C answer boards | not cured (`--d36` pending, s3 c1 and c2) |
| C Tuesday list, "81 se" | cured |
| C e2 scale | not touched |

Ready for a judged run: no. A1, B1 and B2 stand in the way.
