# Second read: c4-maths-ch03-t02 (d41 S4, staged)

I heard 532d81fae against 16fc8d43b. Walk: `/tmp/claude-0/s/270297527662/scratchpad/d41/rr-c4-ch03-t02/`. Matrix rc 0.
The only gated rows are steering 16 (`noPictureThenBoard`, `pictureDrawn`), the walk's under M4. Checker rc 0 in all
three modes. R1 holds: `ackFits` sends the thanks form only to "maza aaya", the noting forms only to "thoda mushkil
tha", and all three fit "theek tha", "haan" and "bore ho gaya". Rows are the walk JSON's.

## A
**A1. The s1 worked step is answered in its own turn and drawn on its board.** Steady 22, stuck 20, offtopic 22,
steering 18: "…7 se 12 ki tarah, har baar 5 jodne par 12 + 5 = 17 aata hai. … Pattern hai 7, 12, 17, 22; … Is pattern
mein har kadam pe kitna judta hai?"
- The key 5 is said about the same 7, 12, 17 just before the question.
- From char 120 the held `number-line-hop@1` writes "+5" on each hop and "7 + 5 + 5 + 5 = 22".
- At offtopic 26 the child answers "+5", the hop label.

What it must do: the step's key is not said earlier in the turn and not drawn on the held board. That needs new worked
numbers (R7) or another first step, and a board that does not write the step size.

**A2. The s3 worked step: its help and reask lead to 6, which the step refuses.** These are heard where offtopic 24 shows
the s1 step's: `simpler`, then `reask`, after "pata nahi".
- The `simpler`: "…jab tak phir Tuesday na aaye; beech ke din gino." Counting Wednesday to Monday gives 6.
- The new `reask`: "…ek Tuesday aur agle Tuesday ke beech kitne din hote hain?" Read literally, the answer is 6.

What it must do: both lead to the count of 7, for example "kitne din baad" (R3).

## B
**B1. The s3 worked step repeats its own turn.** Steady 70: "Sahi jawab, kyunki neeche jaane par column mein 7 judta
hai, toh 12 + 7 = 19. … Ek Tuesday se agla Tuesday kitne din baad aata hai?" She has just gone from Tuesday 12 to 19.
What it must do: the step asks what the turn has not just said (the same cure as A1).

**B2. The s3 close's reason does not start from her answer.** Steady 74, after "30": "Bilkul sahi. 37 tareekh is mahine
mein nahi aati." Nothing she hears says where 37 comes from. What it must do: tie 37 to her 30 (30 + 7) and still fit
the close.

**B3. s2 `remediation[1].simpler` (new) is not true of its board.** It is the then-card's third help rung (`help.js`),
said over the scale from 5 to 25 with marks at 10, 13 and 17. It says "Board ke saare kadam ek-ek karke dekho", but the
steps 7 to 8 and 8 to 10 are not drawn. What it must do: say only what that board shows.

## C
- The calendar answer boards were dropped. "8 + 7 = 15" is said over "Theek neeche ?", and `--d36` reports as pending
  that c2's 7 is drawn by no board. `compare@1`'s `mark.add` could write the answer on the same figure.
- The s3 worked board already lists the Tuesdays (2, 9, 16, 23) that the step leads to.
- s1 e2's card goes to a scale that marks only 7, 12 and 18 while "2, 7, 12, 18" is said (the template takes at most
  3 marks).
- The teach-back reask "81 se ghat-te pattern 81, 72…" says 81 twice (steady 88). Drop "81 se".

## The first reader's rows
| Row | Verdict | Where heard |
|---|---|---|
| A1 rem[1].say | cured | steady 46, stuck 56, offtopic 64, steering 50 |
| A2 rem[0].say | cured | offtopic 52, steering 38 |
| B1 e2 answer board | cured | steady 22, over the marks 7, 12, 17 |
| B2 calendar boards | cured | steady 74 to 78: labelled two-column tables (answer boards: C) |
| B3 grid sentences | cured | steady 64 |
| B4 c2 caption | cured | not reached; fits the marks 8, 16, 32 |
| B5 rem[0] after "13" | cured | steady 78 |
| B6 worked close | said now; the reason is unclear | steady 74 → B2 |
| Cs fixed | cured | roti at steering 48 |

M2's asked steps: s2's is sound (steady 52 to 54). s1's is A1; s3's is A2 and B1.

Ready for a judged run: no. A1, A2, B1, B2 and B3 stand in the way.
