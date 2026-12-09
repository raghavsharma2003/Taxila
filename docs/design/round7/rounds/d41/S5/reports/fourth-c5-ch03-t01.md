# Fourth read: c5-maths-ch03-t01 (c5-ch03-t01), round d41 S5

Heard: f9078366 (report d69c9484), diff eb13e8e8..f9078366.
- Walk: matrix and check rc=0, every gated predicate 0. Pending 13 (pointNoFit 7, thenHelpOtherBoard 6), the walk's.
- Checker: --standard and --standard --d32/d33/d34/d35 rc=0. Plain and --d36 show only S5-4's 8 quick lines.
- Drives (`--drive`, Hindi requests, "B", "khidki", three "samajh nahi aaya", a picture request) heard every change no child reaches. check-run on them: one gated row (B2).

## B
- **B1 (s2 e2 beat `simpler`; drive, third "samajh nahi aaya" at the card, row 26).** "Board par rangin teen hisse ek quarter turn hain, 12 se 3 tak. Clockwise matlab … jaise 2 se 3 ki taraf." This is true of the lit 12→3 board. But it says the ask's simpler from row 22 again, in the same order ("Gol ke teen hisse ek quarter turn hain … 2 ke baad 3"). The third help rung needs another way in.
- **B2 (s2 step 1 `pictureBoard`; drive "screen par dikhao na", row 26).** The predicate pictureSame (gated) fires: "the picture drew the board already on screen". The 4-part circle with one part lit is s2 e3's answer board, held under the close one turn before. The picture needs to show something new without drawing the key or giving it by analogy. If no drawing can, it goes to main's list (M10).
- **B3 (s2 e3 close, unchanged; the turn after the changed whyAlt and before the changed step: steady 52, stuck 78, offtopic 52).** "3 bhare hisse ek taraf, 1 khaali hissa doosri taraf" is said over the answer board, 4 parts with **one** lit. Its own answerViewCaption says "bas ek hissa bhara hai". The reason must be true of the held board.

## C
- s2 e3 whyAlt (steady 50): "wahi 3 clockwise taraf 12 ke bilkul paas hai". But 3 is a quarter turn from 12, not right beside it. Say the distance in quarters.
- At steady 46→48 the two reasons are still close: "5 se clockwise 6, 7, 8 tak: … teen number aage gayi" / "2 se clockwise 3, 4, 5: teen number aage …". This is the topic's one phrase, not a frame.
- s1 rem1.then `hindi` never says "ghadi". After "Kis sui ka", "lambi wali ka" can be heard as the clock's long hand.

## Grader (S5-5)
I probed all 13 changed cards. Keys, accept forms and the offered words "peeche", "upar" and "barabar" grade correct. Named wrong answers grade misconception. Three replies grade incorrect: "bagal mein" (s1 e2), "khidki" (s1 rem0.then), and "ek kinaare par" (s1 c1, which is the prompt's own wrong option).

A script field cures this at no cost: `wrongIfMis` as a list of spoken forms, the live scripts' pattern (c4-maths-ch05-t01, c5-maths-ch02-t02). I tried it on a scratch copy:
- s1 e2 `["at the side","bagal mein","ek kinaare","kinaare par"]`
- s1 c1 `["at the side","ek kinaare par","kinaare par","bagal mein"]`
- s1 rem0.then `["the window","khidki","khidki saamne"]`

All of these then grade misconception. The checker's output in all seven modes stays byte-identical. Without the lists, the child still hears the same help on those paths.

## Third reader's rows
| row | verdict | walk |
|---|---|---|
| A1 s2 e2 simpler | cured; the cure repeats the ask's simpler (B1) | drive row 26 |
| A2 rem1.then hindi | cured (asks the amount of turn, both clocks kept) | drive row 10 |
| B1 one frame | cured | steady 46–60, 80–82 |
| B2 e3 whyAlt | cured (clock, not filled/empty); C above | steady 50–52 |
| B3 rem0.then simpler | cured (nose/back swap, a new handle) | steady 6, stuck 38, steering 12 |
| B4 step 1 picture | named as another turn, but the same board as one turn before (B2) | drive row 26 |

**For the walk order:** pointNoFit, thenHelpOtherBoard, and the s1 worked close without its why (closeShort).

**Ready for a judged run: no.** B1, B2 and B3 stand in the way.
