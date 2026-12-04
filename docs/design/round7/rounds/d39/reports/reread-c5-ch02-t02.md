# Second read: c5-maths-ch02-t02 (round d39, live)

I walked the topic offline as it is now, with four children. `check-run` exits 0 and every gated predicate is 0. The checker
exits 0 in plain, `--standard` and `--d36`. I read the fixer's one commit, `fa9359e1d`, from its diff: 14 lines changed. Rows
below are from my walk (`rr-c5-ch02-t02/dry`). I restored the regenerated files.

## Findings

**A: none.**

**B1. The s1 c2 picture puts the strips in the key's order (offtopic 26).** The child says "drawing karke samjhao". She hears:
"Yeh teen ek jaisi patti hain, … Teeno ka ek-ek hissa dekho. Ab tum batao." The new `pictureBoard` (`wholes@1` as bar)
draws the 12-strip, then the 6-strip, then the 3-strip, top to bottom. Read from the top, that is the answer, 1/12, 1/6, 1/3.
The card says the fractions as 1/3, 1/12, 1/6. The picture must leave the ordering to the child, so draw the strips in the
card's spoken order (3, 12, 6).

**B2. Two help wordings for s2 c1 end on something the card does not ask (R3; no child reaches either).**
- `simpler` would be said at a second miss, followed by "Jo socha hai, woh bol do." (stuck 50 shows how that turn is put
  together). It ends: "Dekho, wahan liye hue hisse aadhe se aage jaate hain ya nahi." That is a yes/no question with an
  unclear "wahan", and the accept list takes no "haan".
- The new `viewCaption` ends: "dekho har patti mein beech tak kitne hisse aate hain". It sends the child to count the parts up
  to the middle. The answers are 5 and "dhai", and the card accepts neither.

Each must end on who has more cake.

**C1. The rule comes back in steering 22.** The new ending, "isliye ek hi cheez ke jitne zyada hisse, har hissa utna chhota",
hears the child's "1/9" (the reader's B is cured). But it is the `whyAlt` from five turns earlier said again, the other way
round (steering 12: "Ek hi dor jitne kam hisson mein bate, har hissa utna lamba").

**C2. A second picture request now draws less than the first (s1 c1, s1 c2, s3 c3; not reached).** The walk draws the
`pictureBoard` first and the board's second view after it. After the two rotis, the view's caption says "doosri roti abhi bani
nahi". After the three strips, the view is the single 12-strip. After the two pizzas, the view says "doosra pizza abhi bana
nahi". Each caption is true of its screen, but the new picture shows less than the one before it.

**C3. The s3 c3 picture reverses what the colour means.** The pizza `pictureBoard` colours the one missing part. On the card's
own board, colour means the parts that are left (6 of 7). The caption says this ("rangeen hissa woh ek hissa hai jo kam
hai"), but "jo kam hai" can be heard as "the smaller one".

**C4. `wrap.ack[1]` has a filler.** "Theek hai, jo tumne kaha, samajh gayi." (steady 120, after "thoda mushkil tha"). It is
true, but "jo tumne kaha" adds nothing.

**C5. One frame is still shared in s2.** `checks[2].simpler` says "har patti mein ek hissa khaali rahega". The new
`remediation[2].then.simpler` says "har patti mein ek aakhri hissa bina rang ke rahega". It is much less than the 11-word frame
the reader found. It ends on "jo 8 mein kati uska ya jo 10 mein", and "10 wali" is accepted.

**Heard and sound:**
- stuck 12: the s1 e1 `simpler`. It is said over the coloured 4-bar and now points at the 8-part piece.
- stuck 40: the worked `simpler`. It names the chocolates by owner, in the board's order.
- stuck 60, steady 40, offtopic 38: "Is patti" is said over the one bar.
- stuck 74: the ribbon `simpler`.
- steady 76 and 78: the cake card now uses one method, the half, from help through to the reason.
- steady 96: "aadha yaani 2/4" ties the child's "aadha" to 2/4. It is true over the answer line.
- The s1 c1 roti picture: two unshaded circles in the card's order.

**Goodbye forms against R1 (`ackFits`):**

| reply | sun liya | samajh gayi | shukriya |
|---|---|---|---|
| theek tha / haan / bore ho gaya | yes | yes | yes |
| maza aaya | – | – | yes |
| thoda mushkil tha | yes | yes | – |

Each form is true after every reply it can reach. None praises, grades, says the lesson was hard or promises anything. One
form thanks and one notes without thanks, as R1 asks.

## The first reader's rows

| Reader's row | Now |
|---|---|
| B worked simpler pehli/doosri (stuck 40) | Cured (stuck 40). The fourth telling at the own step is the walk's (`ownStepWorkedHelp`). |
| B s1 c2 picture shows nothing new (offtopic 26) | Cured, with a new fault: B1 (strips in the key's order). s1 c1 and s3 c3 are cured, not reached (C2, C3). |
| B s2 c1 two methods | Cured (steady 76 to 78). The new endings fall under R3 (B2). |
| B s1 rem[0] simpler stops short (steering 22) | Cured. C1. |
| B shared frame c2 / rem[2].then simpler | Cured. A small part of the frame is left (C5). |
| B s1 e1 simpler gives nothing (stuck 12) | Cured. |
| B (old) s3 e4 "aadha" (steady 96) | Cured. |
| B wrap.ack[1] praises (steady 120) | Cured. R1 holds (table above). C4. |
| C s2 e1 "Pehli patti" | Cured. |
| C ribbon "sirf" | Cured (stuck 74). |
| C s2 bridge recap; C bottle whyAlt ends on the handle | Left. The then-`simpler` after the bottle `whyAlt` now brings it back to the strips. |

For the walk order (these are the walk's, not the script's):
- Help turns that end "Ab tum batao." or "Ab tumhari baari, apna jawab bolo." with the question unsaid: offtopic 26,
  steering 22, stuck 74.
- The roti board brought in under then-card help (`thenHelpOtherBoard`): steering 18 and 22.

**Ready for a judged run: yes.** There is no A. Fix B1 first (offtopic 26 is on a walked path), and B2 if a fixer pass is
open.
