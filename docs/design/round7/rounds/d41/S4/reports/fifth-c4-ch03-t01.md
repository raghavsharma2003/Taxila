# Fifth read: c4-maths-ch03-t01 (c4-ch03-t01), staged, round d41 S4

Diff 583b80f04..187cfa83c (a7ca95059, 187cfa83c). Scratch `/tmp/claude-0/s/270297527662/scratchpad/d41/r5-c4-ch03-t01/`: walk `m/`, drives `drv/` (`o-pics`, `o-hindi`, `o-steps`, `o-c2`, `o-other`).

**Walk:** matrix rc 0, check rc 1. The only gated row is steering 16 (M4). No changed line is reached by the four children, so every one was heard on a drive.

**Modes:** plain, `--standard`, `--d36`, `--d33 --standard`, `--d34 --standard` and `--d35 --standard` all rc 0. `--d32 --standard` is rc 1 on exactly the four M8a rows. `--all` rc 0.

## Findings
- **A1. The two option cards never tell her she picked the wrong one** (both have `wrongIfMis` only, no `wrongAnswers`):
  - s2 c2, plain card: "baayein wala" gets the bare reask with no verdict (c2-baayein, rows 33-34).
  - s2 c2, after the new Hindi form: "baayein wala" (hc12c, rows 35-36) and "ulte haath wala" (hc12-ulte) both get "Chalo, ab pichhle sawaal par wapas chalte hain." She never left the question, so that line is false.
  - s1 c2: "doosre ki" gets the bare reask (c1s1-doosre, rows 15-16). After the new Hindi form, "15 waala group" gets the same false return (c1s1-15, rows 17-18).
  - What the cure must do (R6): name each card's other option as a wrong answer, in the words the prompt and the Hindi form offer it, with a reason that hears her pick. Then walk each one by hand.
- **B1. The new M8a line for s1/c2 does not convince.** It says any other-example picture copies the key or leans to a wrong option. That leaves out one heap of another number (`equal-groups@1 { heap }`), the same thing s2 c1, c3 and rem1.then use ("Ek aur number dekho: …, ek dher mein"). That heap draws neither group, so a reader solving from it alone fails, and it shows the pairing she has to do. Under M8a this goes back to a fixer.
- C. The four s3 own-number pictures (e1 `[3,5]`, e2 `[9,6]`, c1 `[5,9]`, rem0.then `[9,3]`) draw the same two addends that the card's `combine-count@1` already drew. What is new is only the two-wide layout. Heaps of 5 or more show their lone dot at the bottom, but a 3 is drawn as one column. So "abhi koi jodi nahi bani" is a little loose over rows of two, and the picture shows little that is new.
- C. e1's caption "dono dher" is said straight after "3 aur 5 ke saare dots saath aa gaye", and it never says what the two heaps hold.

## Pictures (S4-R6 with main's conditions; S4-R7)
- s1 c1 (pc04, row 14): the line runs 12-22 with "20 − 2 − 2 − 2 = 14". 0 is not on it, and the analogy gives 12. Both conditions are met and the caption is true.
- s1 own step (pc03, row 12): the caption now names the lone bangle that is drawn. True.
- s3 e1, e2, c1 and rem0.then (pc14 row 40, pc15 row 42, pc17 row 48, s3rem row 50): none draws the key and none does the pairing for her. "2" at rem0.then is now heard as wrong and gets help (s3rem2, row 52).
- s1 c2 (pc05, row 16): no picture, so she hears the no-picture line, the help and the reask.

## M8a lines
s1/e3, s1/remediation[0].then and s2/steps[0] convince. s1/c2 does not (B1).

## Hindi forms
Every changed form keeps the whole question and the board's nouns (group, cup/tray, bus/seats, dots, aam, laddoo), and the right answer is taken after it:
- hc04: "0" is taken, and "1" now gets a miss and help.
- hc05: "14 waala group" is taken.
- hc12, hc12b: "daayein wala" and "seedhe haath wala" are taken.
- hc13, hc14, hc18 and hs3 are taken.
- The s1 rem0.then form: "nahi" is taken (s1rem, rows 16-18).

The wrong options worded as these forms offer them are A1.

## The fourth reader's rows
| row | verdict | walk row |
|---|---|---|
| A1 | cured | pc04 14 |
| A2 | cured for the right answer. The wrong option now gets the same false return (A1 above) | hc12b 36; hc12c 36 |
| B1 | cured: "naam" is gone and the simpler ends on the recall. "solah" gets the reask | s3-solah 46-48 |
| B2 | the copying picture is gone, but its M8a line does not convince (B1 above) | pc05 16 |
| B3 | cured: unpaired heaps, and "2" gets a miss | pc14 40, pc17 48, s3rem2 50-52 |
| B4 | cured | hc04b 14-16 |
| B5 | cured | hc05, hc13, hc14, hc18, hs3, s1rem |

## For the walk order
- Steering 16 (M4).
- "Ab tum batao, main sun rahi hoon" with the question unsaid (s3-solah 46, s3rem2 52).
- The return line "Chalo, ab pichhle sawaal par wapas chalte hain" is said after a Hindi form when the answer is not one the card names. It has a script cure here (A1), but the walk says it with nothing in front.

Ready for a judged run: no (A1: `skills[0].checks[1]` and `skills[1].checks[1]`, the other option unnamed; B1: the s1/c2 M8a line)
