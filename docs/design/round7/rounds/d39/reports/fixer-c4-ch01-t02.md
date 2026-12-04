# Fixer d39: c4-maths-ch01-t02 (staged)

Walk `--staged` (`dry2`). Rows are from that walk.

| # | Result |
|---|---|
| B5 | Fixed. "koi nahi" is in `wrongIfMis`, so `ownReasonFits` holds. `whyAltAsHelp: true` is set on s1 c1. Steady 38 now says the own reason, not the key; the child is right at 41. |
| B1 | Half. yourStep `pictureBoard` now draws the tester unturned (`turned:false`), with a caption naming Sonu's way. **Step 1 is left:** the checker's `PICTURE_NONE` (check.mjs:1760) lists it, so a picture there fails all three modes. Once main drops that line it is ready: tester `{on:1,corner:0,turned:false}`, caption "Yahan tester waise rakha hai jaise Sonu ne rakha…". |
| B2 | Fixed. s1 c1 now draws angle@1 samosa 55° / pizza 40° (tester view, new viewCaption). s3 c1 draws `uneven` "Meena ka" and s3 c3 `oval` "anda". The answer-figure rule refuses an answerBoard of another figure, so those three **answerBoards are removed**: each close is said over its posing board and is true there (steady 42, 94, 100). |
| B3 | Fixed. The say is now a photo frame seen with the head tilted (steady 22, offtopic 30). Its `simpler` is now a thumb and finger L, turned (stuck 32). |
| B4 | Fixed. The reason is now "6 cm right angle se zyada, 12 cm kam" (offtopic 64, steady 60, steering 56). It is 9 words: 10 set off `vpcWhole`. |
| B6 | Fixed. pointAlts: s1 e1 is a window corner (stuck 12, steering 6), s3 e2 cycle spokes, s3 e3 a pond ripple. simplers: s2 e3 is a hand fan, s3 e3 is "measure from anywhere on the circle", s2 remediation is two pairs of scissors. |
| B7 | Fixed. The teach-back asks about a tilted square chessboard: "bilkul fit, ya … kona zyada khula?" (tilt plus arm length). Its why, simpler, reask, did and boards were changed to match (steady 100 to 104). |

**C fixed:** "chaukor" is now "square"; c2's "tedhe" is now "tirchhe"; the c3 prompt now has "tester bilkul fit". The s3 c3 reask repeated its prompt (steady 98) and was reworded. **C left:** "tedhi" in c1's and step 1's hindi (the checker refuses the shared word); "mez ke kone"; e1 answer 3; K1; the box pointAlt; the balloon; the dead viewCaptions.

**Keys:** I solved each card again on its new board, and none changes. No accept list was changed.

**Checks:** plain, `--standard` and `--d36` pass, as before. `--all` exits 0. The walk and `check-run` exit 0, with every gated predicate 0. `r8-picture-turn.test.mjs:381` pins this script (tester view 10 → 11, "shape@1 → none" 9 → 8). That file's P6 failure is not from this script. For the builder: three answerBoards are gone.

**Commits:** bb6cb5848 (the script), 0d880e95c (this report).

**Hear first:** steady 36 to 42, stuck 22 to 32, offtopic 30 and 64, steady 98 to 104.

## For the walk order
- Steady 38: the turn ends "Aaram se socho, phir apna jawab batao." and the question is not said.
- Offtopic 26: the step's question is not said after the no-picture line.
- Stuck 30 to 32: the remediation's wordings are said over the door board.
- K1 (4.14) is left.
- R1: the `wrap.ack` forms comply as they are. A reply that hears "mushkil" needs forms by kind.

## Second pass (reread-c4-ch01-t02.md; R8 holds: step 1 keeps no picture)
Walk `dry3`.

| # | old → new | rows |
|---|---|---|
| B1 | window "ek kinaara bilkul khada… isliye right angle" → "Ek postcard ka kona square ke kone par rakh kar socho: woh kone mein poora baith jaata hai, koi khaali jagah nahi bachti…" (a fit test; it does not depend on which way the corner faces) | stuck 12, steering 6 |
| B2 | "frame hila nahi, toh…" → "Square photo frame deewar par tircha latak gaya. Poora frame ek saath ghooma, toh kone bhi saath ghoome, par na zyada khule na kam: ab bhi right angle." Board label "sir jhuka kar" → "tircha latka"; viewCaption and `move` rewritten. This also cures the C: the glue sayAlt is now said over a turned square | steady 22, stuck 22 and 30, offtopic 30 |
| B3 | Teach-back re-authored: a big square chaadar lies slanting on the floor and a small square rumaal's corner is laid on its corner: "bilkul fit hoga, kona khaali bachega, ya rumaal bahar niklega?" The prompt names neither lure's reason. Key "bilkul fit" (solved cold: both are squares; neither the tilt nor the long sides change a corner). "Kona khaali" is the arm-length lure (`wrongIfMis`, with a `whyAlt` marked as help). "Bahar niklega" is the tilt lure (`wrongAnswers`, with its own reason). `why`, `simpler`, `reask`, `did` and accept list are rewritten. Boards: chaadar / tirchi bichhi; the answerBoard is chaadar / rumaal fit, with the turned tester standing in for the rumaal | steady 100 to 104 |
| B4 | "aur teeno alag lambai ke hain" → "Ab Meena ki shape mein centre se kinaare tak teen alag jagah teer kheenche hain." (only what is drawn; no `uneven` name seed gives three lengths that plainly differ) | not reached |

**C fixed:** "6 cm right angle se zyada, 12 cm kam" → "6 cm wala right angle se zyada; doosra kam" (9 words; offtopic 64, steady 60, steering 56). The hand fan → "Rasoi ka chimta…". "Ek jitna kholo" → "ek jaisa V bana kar kholo". **C left:** the egg's "3 cm / 2 cm", because `oval` refuses fewer than two numeric radii (`oval_radii`).

**Checks:** plain, `--standard` and `--d36` pass, unchanged except info lines. `--all` exits 0. The walk and `check-run` exit 0 with every gated predicate 0 (pending as in the first pass). Test pin unchanged: `r8-picture-turn.test.mjs:381` (tester view 10 → 11, "shape@1 → none" 9 → 8). The teach-back still has 2 boards, both shape@1. **Commit:** a0aa15dc0 (script).

## Third pass (third-c4-ch01-t02.md)
Walk `dry4`; driven: `drv/tb.json` (tbBahar, tbKhaali, tbFit, chimta3), the third reader's paths.

| # | old → new | rows |
|---|---|---|
| B1 | prompt "Ek chhote square rumaal ka kona uske kone par rakho. Rumaal ka kona bilkul fit hoga, …?" → "Badi square chaadar zameen par tirchi bichhi hai. Chhote square rumaal ka kona uske kone par rakho, ek kinaara chaadar ke kinaare ke saath. Rumaal bilkul fit hoga, kona khaali bachega, ya rumaal bahar niklega?" The laying is said the way the tester is laid: corner on corner, one edge along an edge. The prompt does not say "ghuma kar" and does not say it fits. reask → "Rumaal ka kona tirchi chaadar ke kone par, ek kinaara uske kinaare ke saath: bilkul fit, kona khaali, ya rumaal bahar?" The `simpler` is cut to 17 words: with the longer prompt, the help turn at a second miss came out empty (driven tbKhaali: "Abhi yeh sahi nahi hai. Yahan tak theek hai?", then a T5 throw on "pata nahi"). | steady 100 to 104; dr tbKhaali 54 to 60, tbBahar 54 to 58, tbFit 56 |

**Solved again, cold:**
- **Key:** with one edge laid along the sheet's edge and both corners right angles, the rumaal's other edge falls on the sheet's other edge, so "bilkul fit" is the one right answer.
- **"kona khaali" is still a real mistake:** it believes the big sheet's corner is more open. It hears its own `whyAlt` (dr tbKhaali 56).
- **"bahar niklega" is still a real mistake:** it believes the slanting corner is narrower, as at the kite. Its own reason is not said, because the walk keeps no named answer at the closing question (dr tbBahar 56 hears the `simpler`). That is the walk's.
- Laid this way, Sonu's straight-tester reasoning no longer applies.

**C:** the answerBoard's label "rumaal fit" → "kone mein rumaal" (steady 104). The s2 e3 `simpler` (the checker requires one) chimta → "Angle ko ghumaav samjho: darwaza apne kabze par jitna ghoomta hai, kabze ke paas deewar aur darwaze ke beech utna hi angle banta hai." This is an angle as an amount of turn, not "thoda… chhota, zyada… bada" (dr chimta3 30). A clock-hands version was refused by the checker (numbers not in the card). The egg's labels are left (`oval_radii`).

**Checks:** plain, `--standard` and `--d36` give the same output as the second pass. `--all` exits 0. The walk and `check-run` exit 0, gated 0. The test pin is unchanged (`r8-picture-turn.test.mjs:381`). Boards: only the teach-back answerBoard's label changed. **Commit:** 524c6ffd9 (script).

**For the walk order:** dr tbBahar 56: no named reason at the closing question. dr tbKhaali 58: "Ab tum batao." with the question unsaid. A long closing question can empty the second-miss help turn and then throw T5 on a give-up (seen before this pass's cut).
