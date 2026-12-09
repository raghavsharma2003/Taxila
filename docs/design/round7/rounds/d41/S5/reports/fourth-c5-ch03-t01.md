# Fourth read: c5-maths-ch03-t01 (c5-ch03-t01), round d41 S5

Heard: f9078366 (report d69c9484), diff eb13e8e8..f9078366.
- Walk: matrix and check rc=0, every gated predicate 0. Pending 13 (pointNoFit 7, thenHelpOtherBoard 6), the walk's.
- Checker: --standard and its four --d3N modes rc=0. Plain and --d36 show only S5-4's 8 quick lines.
- Drives heard every change no child reaches. check-run on them gives one gated row (B2).

## B
- **B1 (s2 e2 beat `simpler`; drive, third "samajh nahi aaya" at the card, row 26).** "Board par rangin teen hisse ek quarter turn hain, 12 se 3 tak…" is true of the board. But it repeats the ask's simpler from row 22 in the same order ("Gol ke teen hisse ek quarter turn hain … 2 ke baad 3"). The third rung needs another way in.
- **B2 (s2 step 1 `pictureBoard`; drive "screen par dikhao na", row 26).** The gated pictureSame fires: the 4-part circle with one part lit is e3's answer board, held one turn before. The picture must show something new that neither draws the key nor gives it by analogy. If no drawing can, the step goes on main's list (M10).
- **B3 (s2 e3 close, unchanged, next to both changes; steady 52, stuck 78, offtopic 52).** "3 bhare hisse ek taraf, 1 khaali hissa doosri taraf" is said over the answer board, where only **one** part is lit (its answerViewCaption: "bas ek hissa bhara hai"). It must be true of the held board.

## C
- s2 e3 whyAlt (steady 50): "3 … 12 ke bilkul paas" is loose. 3 is a quarter turn from 12, so say it in quarters.
- Steady 46→48: the two reasons share "se clockwise … teen number aage". That is the topic's one phrase.
- s1 rem1.then `hindi` never says "ghadi". After "Kis sui ka", "lambi wali ka" can be heard as the long hand.

## Grader (S5-5)
I probed the 13 changed cards. Keys, accept forms and the offered "peeche", "upar", "barabar" grade correct, and named wrong answers grade misconception. Three replies grade incorrect: "bagal mein" (s1 e2), "khidki" (s1 rem0.then), and "ek kinaare par" (s1 c1, the prompt's own option).

A field cures this at no cost: `wrongIfMis` as a list of spoken forms, as in the live scripts (c4-maths-ch05-t01, c5-maths-ch02-t02). On a scratch copy I used:
- s1 e2 `["at the side","bagal mein","ek kinaare","kinaare par"]`
- s1 c1 `["at the side","ek kinaare par","kinaare par","bagal mein"]`
- rem0.then `["the window","khidki","khidki saamne"]`

All grade misconception, and the checker's output in all seven modes is unchanged.

## Third reader's rows
| row | verdict | walk |
|---|---|---|
| A1 | cured; the cure repeats (B1) | drive 26 |
| A2 | cured | drive 10 |
| B1 | cured | steady 46–60, 80–82 |
| B2 | cured; C above | steady 50–52 |
| B3 | cured | steady 6, stuck 38, steering 12 |
| B4 | named as another, but the same board (B2) | drive 26 |

**For the walk order:** pointNoFit, thenHelpOtherBoard, s1 worked close without its why.

**Ready for a judged run: no.** B1, B2 and B3 stand in the way.
