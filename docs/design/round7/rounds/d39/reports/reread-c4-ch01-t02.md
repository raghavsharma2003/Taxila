# Second read, round d39: c4-maths-ch01-t02 (staged)

Script at bb6cb5848 (the fixer's one commit). Walk `--staged`: `check-run` exits 0. The checker passes in all three modes. **No A.**

## Main's three questions
**(1) Closes over the wrong option.** At s1 c1 (steady 42, stuck 48, offtopic 44, steering 28), s3 c1 (steady 94) and s3 c3 (steady 100), every sentence is true of the board held. Each close first sets aside the drawn option, so the screen backs her "sahi" by elimination and never contradicts it. Her own option is never drawn (C).
**(2) Teach-back:** B3.
**(3) Images.** True and familiar: the L of thumb and finger (stuck 32), the spokes (equal, middle to rim), the ripple and the scissors. The window is B1, the frame B2, the fan a C.

## Findings
**B1. Window: the test for a right angle becomes "upright".** In stuck 12 (the child says "pata nahi, aap batao") and steering 6 ("nahi") she hears "khidki ka kona… ek kinaara bilkul khada hai aur doosra bilkul leta hua. Square ka har kona bhi aisa hi hai, isliye woh right angle hai." It is true of the straight square on the board, but it makes facing upright the reason: the misconception (`m-tilted-not-right`) the next thirty turns undo. The handle must not tie a right angle to which way a corner faces.

**B2. Frame: the reason holds only for a thing that did not turn.** In steady 22 ("No"), stuck 22 ("No") and offtopic 30 ("Yes", Sonu's tile) she hears "…frame tircha dikhta hai, par frame hila nahi, toh uske kone ab bhi right angle hain." Her square or tile really is turned, so "hila nahi" misses her mistake. The say must give a reason that holds for a square that is turned.

**B3. The teach-back is s1 c2 again.** Its board is s1 c2's board with "carrom board" relabelled "chessboard". The prompt itself says "ghumaya hua tester", so the tilt half is done for her. What is left is skill 2's arm-length lure, and the prompt names that lure's reason ("lambi bhujaon ki wajah se"). Solved cold, "bilkul fit" is the one answer and the `why` says why. It needs an object and frame no card used.

**B4. The s3 c1 view caption is false.** "…teeno alag lambai ke hain" is said over arrows that measure 95.4, 101.7 and 95.6: two look equal. No walk reaches it. The caption must say only what is drawn, or the drawing must make the three differ.

**C.**
- s3 c3's board labels the egg "3 cm" and "2 cm": with two options, that answers the card and repeats e2's roti. The `oval` template needs two radii.
- "6 cm right angle se zyada" (steady 60) compares a length with an angle; it needs "wala".
- The "haath wala pankha" most homes know is the flat one, and it does not open.
- "Ek jitna kholo" (the scissors) can mean an equal gap between the tips.
- In stuck 30, the glue `sayAlt` is said over a board labelled "sir jhuka kar".

## The first reader's rows
| Row | Status | Walk |
|---|---|---|
| B1 | Cured at the own step; step 1 is R8's | not reached |
| B2 | Cured. The closes are true. New B4 and a C. | steady 42, 94, 100 |
| B3 | Repeat cured. Say cured by something worse (B2); `simpler` cured. | steady 22, stuck 32 |
| B4 | Cured (a C on wording) | steady 60 |
| B5 | Cured | steady 38 |
| B6 | Cured, except the window: cured by something worse (B1) | stuck 12, steering 6 |
| B7 | Not cured (B3) | steady 100 |

`wrap.ack` (R1, `ackFits`): form 1 fits all five replies, form 2 all but "maza aaya", form 3 all but "thoda mushkil tha". It complies.

Walk's (R4): steady 38 and offtopic 26 leave the question unsaid; stuck 30–32.

**Ready for a judged run: no.** In the way: B1 (stuck 12, steering 6) and B3 (steady 100). Fix B2 (steady 22, stuck 22, offtopic 30) and B4 in the same pass.
