# Second read, round d39: c4-maths-ch01-t02 (staged)

The script is at bb6cb5848, the fixer's only commit. I walked it with `--staged` (four children). `check-run` exits 0, and every gated predicate is 0. The checker passes plain, `--standard` and `--d36`. I measured the second views with `viewBoardOf` and `expand`, and I ran `ackFits`. **No A.**

## Main's three questions
**(1) Closes over wrong-option boards.** These are s1 c1 (steady 42, stuck 48, offtopic 44, steering 28), s3 c1 (steady 94) and s3 c3 (steady 100). Every sentence is true of the board held under it. Each close first sets aside the drawn option ("samose aur pizza ki nok patli hain", "haath se bane gol mein doori badal sakti hai", "anda ek taraf lamba hai"), so the screen supports her "sahi" by elimination and never contradicts it. Her own option is never drawn (C).

**(2) Teach-back:** see B3.

**(3) Images.** These are true and known to a class 4 child: the L of thumb and finger (stuck 32), the bicycle spokes (said from the middle to the rim at equal length; a fair argument), the pond ripple (the ripple is a circle; only how it looks from the bank changes), and the scissors. The window and the frame are B1 and B2. The fan is a C.

## Findings
**B1. Window: the right-angle test becomes "one edge upright, one flat".** Stuck 12 (child: "pata nahi, aap batao") and steering 6 ("nahi") hear "Ghar ki khidki ka kona dekho: wahan ek kinaara bilkul khada hai aur doosra bilkul leta hua. Square ka har kona bhi aisa hi hai, isliye woh right angle hai." This is true of the straight square on the board. But it makes being upright the reason, and that is the misconception (`m-tilted-not-right`) the next thirty turns undo. A tilted square has no upright edge. The handle must not tie a right angle to which way the corner faces.

**B2. Frame: the reason holds only for a thing that did not turn.** Steady 22 ("No", the turned square), stuck 22 ("No") and offtopic 30 ("Yes", Sonu's tilted tile) hear "…frame tircha dikhta hai, par frame hila nahi, toh uske kone ab bhi right angle hain." Each child's square or tile really is turned. "Hila nahi" puts the reason in not moving, so it does not reach her mistake. The say must give a reason that holds for a square that is turned.

**B3. The teach-back is s1 c2 again.** Its board is s1 c2's board with "carrom board" relabelled "chessboard". The prompt itself says "ghumaya hua tester", so it does the tilt half for her. What is left to answer is skill 2's arm-length lure, and the prompt names that wrong option's reason ("lambi bhujaon ki wajah se"). Solved cold: "bilkul fit" is the one answer, and the `why` says why. It needs an object and a frame that no card has used, where she must bring the idea herself.

**B4. The s3 c1 second view is false of its screen.** On a picture request, "…teen teer kheenche hain, aur teeno alag lambai ke hain" is said over `uneven` + `threeRadii`, whose arrows measure 95.4, 101.7 and 95.6. Two of them look equal. No walk reaches this. The caption must say only what is drawn, or the drawing must make the three differ.

**C.**
- s3 c3's posing board labels the egg "3 cm" and "2 cm". With two options, that answers the card and repeats e2's roti board. (`oval` needs two radii, so the template cannot draw it plainly.)
- Steady 98: "Dono ke centre se… dekho" is said over a board that shows only the egg.
- Steady 60, offtopic 64, steering 56: "6 cm right angle se zyada" compares a length with an angle. It needs "wala".
- s2 e3 `simpler`: the "haath wala pankha" a Hindi-speaking home knows is the flat woven one, and it does not open.
- s2 remediation `simpler`: "ek jitna kholo" can be heard as an equal gap between the tips.
- s3 e3 `simpler` is the point said from the circle's side.
- Stuck 30: the glue `sayAlt` is said over the board labelled "sir jhuka kar".

## First reader's rows
| Row | Status | Walk |
|---|---|---|
| B1 | Cured at the own step: its picture is Sonu's unturned tester, true beside the held board. Step 1 stays without a picture (R8); its line is the walk's. | not reached; offtopic 26 |
| B2 | Cured: the closes are true. A new B4 in the s3 c1 view, and a C at s3 c3. | steady 42, 94, 100 |
| B3 | The repeat is cured. Cured by something worse at the say (B2). The `simpler` is cured. | steady 22, stuck 32 |
| B4 | Cured (C on wording) | steady 60 |
| B5 | Cured | steady 38 |
| B6 | Ripple, spokes and scissors cured. Window cured by something worse (B1). Fan cured with a C. s3 e3 `simpler` partly cured. | stuck 12, steering 6 |
| B7 | Not cured (B3) | steady 100 |

`wrap.ack` against R1: "Achha, theek hai." fits all five replies. "Hmm, achha, samajh gayi." fits all but "maza aaya". "Theek hai, batane ke liye shukriya." fits all but "thoda mushkil tha". It complies.

Walk's (R4): steady 38 and offtopic 26 end with the question unsaid; stuck 30–32 say help over the door board.

**Ready for a judged run: no.** In the way: B1 (stuck 12, steering 6) and B3 (steady 100). B2 (steady 22, stuck 22, offtopic 30) and B4 should be fixed in the same pass.
