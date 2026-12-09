# Fourth read: c4-maths-ch03-t01 (c4-ch03-t01), staged, round d41 S4

Diff 3e9ca250f..583b80f04. Walk `r4-c4-ch03-t01/`: matrix rc 0, check rc 1, gated only steering 16 (M4). Drives in `drv/`: a picture at every card and step, Hindi at each rewritten form.

**Checker:** rc 0 in plain, `--standard`, `--d36`, `--d33`, `--d34`, `--d35`. `--d32 --standard` rc 1 on exactly the three M8a rows. `--all` rc 0.

## Findings
- **A1. The s1 c1 picture draws the key** (pc04, row 14). The hop line from 8 is labelled 0, 2, 4, 6, 8, 10. The card asks for the even number after 2; the next label left of 2 is 0.
- **A2. s2 c2's Hindi form: her right answer is not taken** (hc12, rows 34-36). The form asks "ulte haath wala ya seedhe haath wala?" and never says which house is where. She says "seedhe haath wala" and hears "Chalo, ab pichhle sawaal par wapas chalte hain…".
- **B1. s3 step simpler ends on "16 ka naam batao"** (s3-solah, rows 46-48). The lesson never calls odd/even a "naam". She says "solah" and gets only the bare prompt.
- **B2. s1 c2's picture by another example fails main's condition 1** (pc05, row 16). `[6,7]` is in the card's order: 6 drawn as full pairs, 7 with one left over. Copying it answers "pehla", which is the key.
- **B3. Three s3 pictures split the card's numbers and set each lone one in its own circle labelled "1"**: e1 `[2,1,2,2,1]` (pc14, row 40), c1 `[4,1,8,1]` (pc17, row 48), rem0.then `[8,1,2,1]` (not reached). Each does the pairing for her and shows lone ones: rem0.then asks "kitne akele bachenge?" (key 0) over two lone circles, which invites "2".
- **B4. s1 c1's Hindi form drops "even" and "2 kam"** (hc04, row 14). In "2 ke turant baad kaunsi ginti?", the number right after 2 is 1. She says "1" and misses.
- **B5. The Hindi forms rename what the board writes**: toli/group, pyaale/cup, mithai/laddoo, "16 phal"/"16 aam", gaadi/bus. One name for one thing: change the verbs, not the nouns.
- C. All four s2 pictures by another number (76, 34, 52, 48) are even, the same as the cards' keys. They pass condition 1 as worded.
- C. The s1 own-step caption leaves out the lone bangle that is drawn (pc03, row 12).
- C. The s2 e3 picture (34's ones) shows nothing of the 9 tens the card asks about.

The other seven rewritten Hindi forms say what is asked and are true of the board held.

## Pictures
- **By another example (S4-R6):** the s1 worked step (8 in 4 pairs) and s2 c1, c3, e3 and rem1.then meet both of main's conditions; s1 c2 does not (B2).
- **Of the card's own numbers (16):** s1 c1 draws the key (A1); B3's three lean to the wrong answer; s3 e2 `[8,1,6]` leans to the key; the rest draw no key.
- **The fixer's three M8a lines** all convince: the empty plate and tray are already drawn, and any drawing at the s2 step would mark the ones place.

## The third reader's row
| row | verdict | walk row |
|---|---|---|
| B1 | not cured: it ends on the step's asking (R3), but in words heard as "say sixteen" | s3-solah 46-48 |

## For the walk order
Steering 16 (M4). "Ab tum batao" with the question unsaid (s3-solah 46).

Ready for a judged run: no (A1 `skills[0].checks[0].pictureBoard`; A2 `skills[1].checks[1].hindi`; B1-B5)
