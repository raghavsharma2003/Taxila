# Fixer, round d39: c4-maths-ch01-t02 (staged)

Walk `--staged`, four children (`dry2`); rows below are mine.

| # | Fixed / left |
|---|---|
| B5 | Fixed. `help.js` `ownReasonFits`: "koi nahi" is in `wrongIfMis`, outcome misconception, so a marked whyAlt fits. Set `whyAltAsHelp: true` on s1 c1. Steady 38 now says "Teeno mein se ek kona seedha rakhne par tester mein bilkul fit hota…" (it used to give the key); the child answers "kitaab wala kona" at 41. |
| B1 | Half. yourStep `pictureBoard`: the tester is now unturned (`turned:false`, corner 2), with caption "Yahan tile ke doosre kone par tester Sonu ki tarah seedha rakha hai…" (not reached in the walks). **Step 1 is left**: the checker's `PICTURE_NONE` (check.mjs line 1760) lists `s1/workedExample.steps[0].ask`, so a `pictureBoard` there fails all three modes ("take it off the list"). It is ready once main drops that line: shape@1 tile/tirchi lagi, `tester {on:1, corner:0, turned:false}`, caption "Yahan tester waise rakha hai jaise Sonu ne rakha: tirchi tile par seedha, toh uske kinaare tile ki bhujaon se hat kar pade hain." Offtopic 26 is still `problemAlt`. |
| B2 | Fixed. s1 c1: angle@1 samose ki nok 55° / pizza ki nok 40° (the view is the tester; viewCaption rewritten). s3 c1: `uneven` "Meena ka". s3 c3: `oval` "anda" (3 cm, 2 cm). The checker's answer-figure rule refuses an answerBoard that draws another figure, so these three `answerBoard`s are **removed**: each close is now said over its posing board (steady 42, 94, 100; true there). |
| B3 | Fixed. The say is now a square photo frame seen with the head tilted (board: frame / sir jhuka kar). Its `simpler` is now "Angootha aur pehli ungli L ki tarah kholo…" (stuck 32). Heard at steady 22, stuck 22, offtopic 30. |
| B4 | Fixed. "6 cm wala zyada khula, chahe bhujayein chhoti hon" → "6 cm right angle se zyada, 12 cm kam" (9 words: a 10-word form set off `vpcWhole` at offtopic 64). Heard at steady 60, offtopic 64, steering 56. |
| B6 | Fixed. pointAlts: s1 e1 is now a window corner (stuck 12, steering 6), s3 e2 a cycle wheel's spokes, s3 e3 a pond ripple. simplers: s2 e3 is now a hand fan, s3 e3 "stand anywhere on the circle and measure", s2 remediation big and small scissors. |
| B7 | Fixed. The teach-back now asks about a square chessboard, 30 cm sides: "bilkul fit, ya lambi bhujaon ki wajah se kona zyada khula?" (tilt plus arm length). I changed its why, simpler, reask, did and both boards to match. Heard at steady 100 to 104. |

**C fixed:** chaukor → square (stuck 10); "tedhe" → "tirchhe" in c2's hindi; the c3 prompt now has "tester bilkul fit hoga". New: the s3 c3 reask repeated its prompt after help (steady 98, `repeatedAuthored`), so it is now "Gol toh dono hain; chudi aur anda, inmein se circle kaunsa hai?". **C left:** "tedhi" in c1's and step 1's hindi (the checker's 50% shared-word rule refuses "tirchi"); "mez ke kone"; e1 answer 3; K1; the box pointAlt; the balloon; the dead viewCaptions.

**Keys:** I solved each card again on its new board, and every key stands (book, Pooja, bangle, fit, 6 cm, No). No accept list was changed.

**Checks:** the checker passes in plain, `--standard` and `--d36` (only info lines differ). `--all` exits 0. The walk exits 0. `check-run` exits 0 with every gated predicate 0 (pending: pointNoFit 9, which is +2 aside returns from steady's shifted path; thenHelpOtherBoard 2; returnColdAfterVerdict 3). Tests: `r8-picture-turn.test.mjs:381` pins this script's counts ("angle@1 → angle@1 tester" 10 → 11, "shape@1 → none" 9 → 8). Its P6 diff (compare, measured, shade-grid) is not from this script. For the closing builder: three answerBoards are gone (s1 c1, s3 c1, s3 c3).

**Commits:** bb6cb5848 (script), then this report.

**Second reader first:** steady 36 to 42, stuck 22 to 32, offtopic 30, offtopic 64, steady 98 to 104.

## For the walk order
- Steady 38: the own-reason turn ends "Aaram se socho, phir apna jawab batao." and the question is not said (R4).
- Offtopic 26: the no-picture line plus problemAlt, then "Chalo, ab tumhari baari." with the step's question unsaid (R4). The script fix waits on the `PICTURE_NONE` line.
- Stuck 30 to 32: the remediation's sayAlt and simpler are said over the door board (`thenHelpOtherBoard`).
- 4.14 K1 (steady 70 in the old walk) is left.
- R1: the three `wrap.ack` forms meet the ruling and are unchanged. A reply that hears "mushkil" needs forms by kind (the walk's).
