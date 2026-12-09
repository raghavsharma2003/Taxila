# Fifth read: c4-maths-ch03-t01 (c4-ch03-t01), staged, round d41 S4

Diff 583b80f04..187cfa83c. Scratch `/tmp/claude-0/s/270297527662/scratchpad/d41/r5-c4-ch03-t01/`: walk `m/`, drives `drv/o-*`.

**Walk:** matrix rc 0, check rc 1. The only gated row is steering 16 (M4). No child reaches a changed line: all heard on drives.

**Modes:** plain, `--standard`, `--d36`, `--d33`, `--d34` and `--d35` rc 0. `--d32` rc 1 on exactly the four M8a rows. `--all` rc 0.

## Findings
- **A1. The two option cards never tell her she picked the wrong one.** Neither names its other option as a wrong answer.
  - s2 c2: "baayein wala" gets a bare reask with no verdict (c2-baayein, rows 33-34). After the new Hindi form, "baayein wala" and "ulte haath wala" get "Chalo, ab pichhle sawaal par wapas chalte hain." (hc12c, rows 35-36). She never left the question, so that is false.
  - s1 c2: "doosre ki" gets a bare reask (c1s1-doosre, rows 15-16). After its Hindi form, "15 waala group" gets the same false return (c1s1-15, rows 17-18).
  - The cure must name each card's other option as a wrong answer (R6), in the words the prompt and the Hindi form use, with a reason that hears her pick.
- **B1. The new M8a line for s1/c2 does not convince.** It leaves out one heap of another number (`equal-groups@1 { heap }`), which s2 c1, c3 and rem1.then already use. That heap draws neither group, so solving the card from it alone fails, and it shows the pairing she has to do.
- C. The four s3 own-number pictures (e1, e2, c1, rem0.then) redraw the two addends the `combine-count@1` board already drew. The only new thing is the two-wide layout. A 3 is drawn as one column.
- C. e1's caption ("dono dher") never says what the heaps hold.

## Pictures
- s1 c1 (pc04, row 14): the line runs 12-22 with "20 − 2 − 2 − 2 = 14". There is no 0, and the analogy gives 12. Both of main's conditions are met and the caption is true.
- s1 own step (pc03, row 12): the caption now names the lone bangle. True.
- s3 e1, e2, c1, rem0.then (pc14, pc15, pc17, s3rem): none draws the key, and none does the pairing for her.

## M8a lines
s1/e3, s1/rem[0].then and s2/steps[0] convince. s1/c2 does not (B1).

## Hindi forms
Each changed form keeps the whole question and the board's nouns, and the right answer is taken after it:
- hc04: "0" is taken, and "1" now gets help.
- hc05: "14 waala group" is taken.
- hc12b: "seedhe haath wala" is taken.
- hc13, hc14, hc18 and hs3 are taken.
- s1rem (rows 16-18): taken.

## The fourth reader's rows
| row | verdict | walk row |
|---|---|---|
| A1 | cured | pc04 14 |
| A2 | cured for the right answer; the wrong option gets the same false return (A1 above) | hc12b 36, hc12c 36 |
| B1 | cured: "naam" is gone and the simpler ends on the recall | s3-solah 46-48 |
| B2 | the picture is gone, but its M8a line does not convince (B1 above) | pc05 16 |
| B3 | cured: "2" now gets a miss | s3rem2 50-52 |
| B4 | cured | hc04b 14-16 |
| B5 | cured | hc05, hc13, hc14, hc18 |

## For the walk order
- Steering 16 (M4).
- "Ab tum batao" with the question unsaid (s3-solah 46, s3rem2 52).
- The false return after a Hindi form when the answer is not one the card names: it has a script cure here (A1).

Ready for a judged run: no (A1 `skills[0].checks[1]`, `skills[1].checks[1]`; B1 the s1/c2 M8a line)
