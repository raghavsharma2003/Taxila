# Cold read: c6-maths-ch08-t01 (staged, to go live), round d41 S6

Script at 9199b99e. Walk (`…/S6/reader-c6-ch08-t01/walk/`): matrix rc 0, check rc 1. The only gated rows are steering 16 (orderParts,
orderStays, partOnce) and 18 (orderDisplaced). Rows are the walk's director rows (the gate's numbering). Unreached replies went
through `classifyFast` (`…/tools/grade.mjs`, `grade2.mjs`), and views through `altCall`.

Checker: plain and `--d36` have 8 rows each, all `e*.quick` (M1). The five `--standard` modes are 0. G4 wall (M18): ok, 0 breaches.
Hunt 4: `r7-board-ref` passes 17/17 but reads only `data/lesson-scripts/`. Its loop run on this script (`tools/boardref.mjs`): all 8
explain boards are taken on their points. No remediation has its own board, and no `say` points at a drawing.

## Pass 6 (sentence against the held screen)
- **A1. On s1's boards, OA is not part of AB.** shape@1 draws the diameter as a horizontal arrow and the radius as a separate arrow
  up and to the right, with no points A or B.
  - Worked example (steady 16-20, stuck 34, offtopic 18-20). It says "A aur B kinaare par hain, aur seedhi line AB, O se guzarti
    hai. OA 7 cm hai", then "OA aur OB dono O se kinaare tak hain". The board shows OA pointing away from AB, and no OB at all.
    The own step's `whyAlt` "OA aur OB ek seedh mein judkar AB banate hain" is untrue of that board.
  - s1 e2 (steady 6). "Centre O ise do radius mein baant-ta hai" and "Is circle mein OA 6 cm ho…" are said over the same picture.
  - Cure: label the drawn radius "radius 7 cm" / "radius", and let e2 ask "Is circle ka radius 6 cm ho…".
- **A2. s2 e3's answer board draws the wrong answer.** The key is "nahi" (the compass opened from 4 cm to 5 cm, so no circle).
  Steady 46, stuck 78 and offtopic 60 close over a perfect circle with "pehle 4 cm" on its radius and "khisakne ke baad 5 cm" as a
  floating name. Its radii view draws three radii, all "pehle 4 cm". The help on the card points at a 5 cm that is drawn nowhere:
  `simpler` "dooriyan dekho: 4 cm aur 5 cm" and `whyAlt` "yahan kuch hissa 5 cm door aaya". Cure (R5): shape@1
  `{shape:"uneven", centre, radii:["pehle 4 cm","baad mein 5 cm"]}`.
- C: s2 e3's point names "arc" over a board with no arc (shape@1 has `arc`).
- Everything else is true of the held screen: the M3 captions and the pictureCaptions (stuck 18, offtopic 26, steady 18).

## Pass 1
- **B1. "milao/milakar" means add in s1 and compare in s2 and s3.**
  - Add: s1 e1 `reask` "dono dooriyan milakar kitne cm?" (stuck 8).
  - Compare: s3 e2 `simpler` "…point ki doori 4 m; dono ko milao" (a child who has learnt "milakar" = add answers 10). Also s2 c1
    and s3 c1 `simpler`, s3 yourStep `simpler`, `did`, `wrap.covered`.
  - Use "tulna karo".
- **B2. s3 e2 `why`** "4 m radius ke 6 m se kam hai" (steady 70) is heard as "a 4 m radius…" and never says "andar".
- C: "centre ko chhoo" sits beside "guzarti hai" for one idea (stuck 24, 26, 32). "Ghera" means both the edge and the ring. s2 e3's
  card says "khul gaya", but its why and simpler say "khisakne".

## Pass 2 and Pass 4
Every card solved again: keys right and unique, no two fair answers, the accept lists right-only (G4 agrees).
- **B3. The same sum three times in a skill.** In s1, e2's card (OA 6 → AB) is the worked own step (OA 7 → AB). In s2, e2's card
  (diameter 14 → opening) is the worked own step (16) and c3 (24), and worked step 1 asks what e2 has just asked. Turn e2's cards the
  other way.

## Pass 3 and Pass 5
- **B4. Worked closes that say no reason** (closeShort).
  - s1 at steering 32 and stuck 52: the own step's `simpler`, heard just before, shares the worked `why`'s frame "centre ke ek taraf
    ek radius hai aur doosri taraf doosra".
  - s2 at steady 54 and offtopic 66.
  - s3 at steady 74: G's 5 m > 4 m is never said.
  - Reword, or shorten the `answer` or the next card, then walk again.
- **B5. s2 rem[1] reached from e3's "haan"** (offtopic 51-58).
  - Her mistake is that a slipped compass still makes a circle. The `say` ("har baar wahi khulaav"), the then-card (an unchanged
    6 cm) and the `sayAlt` ("taangein… hilti nahi") all describe a compass that did not move. That is said right after the card
    where it did, and her mistake is never named.
  - The `say` also states the then-card's key ("utna hi door" = 0, and `accept` holds "barabar"; rule 12).
- **B6. s1 rem[0] for e2's "3 cm"** (steady 9-12). She halved where she should double, and the then-card asks a halving (26 → 13),
  so her habit answers it right. In one turn there are two folds: the diameter "at the centre" and the roti "through the middle".
- **B7. s1 e3, for the child who halved CD** (stuck 19-26, offtopic 11-16). The rem `say`, then `simpler`, e3 `pointAlt` and e3
  `simpler` all repeat "the line through the centre is the longest, the diameter". None says "half of AB, not of CD". Stuck 26 ends
  on "CD… sirf ek chord hai" (R3). End e3's `simpler` on the ask.
- **B8. The `simpler` repeats its `say`** (dead text): s3 rem[0] takes 87% of its words from the say, and s3 rem[1] 95%.

## New hunts
- **B9. Askings without their numbers (R10).** Where the point splits off, the card turn is the prompt alone:
  - s1 e1 at steering 6 and stuck 6, with no "4 cm";
  - s2 e1 at steady 34, offtopic 38 and steering 40, and its `hindi` at steady 36, with no "3";
  - s2 e2 at steady 42 and offtopic 48, and its `hindi`, with no "14".
  - The prompt can carry its number at no cost.
- **B10. Invited forms graded `incorrect`** (M16):
  - s2 c2: "haan, har point 5 cm par hoga" (the prompt's echo) and "haan, har bindu 5 cm door hoga" (the hindi's);
  - s2 rem[0] then: "haan, bana payegi" (hindi) and "haan kaafi hai" (reask);
  - s1 e1: "jod 8 hai" (the hindi asks "jod");
  - s1 c2: "radius 4.5 se zyada hai".
  - Model-graded: s2 e3 "poora gol nahi banega", s3 c1 "nahi pahunchega", s3 rem[0] then "mumkin nahi".
- **B11. The bridges' easier wordings** (s1 and s2) open on what comes next, not on what was learnt (R2). Their second sentence
  describes the board: "Board par compass se bana ek circle hai", but no compass is drawn.
- C: s1 rem[1]'s picture (a diameter longer than a chord) shows the rule its card asks; it passes M8's test. s2's worked `answer`
  names steps no step did.

## The author's rows to hear first
1. Worked openings: steady 16, stuck 30-34 and offtopic 18-20 are A1. Steady 46 and offtopic 60-64 are B3. Steady 70 is fine.
2. Remediations:
   - steady 10 is B6;
   - steady 50, stuck 36 and 62, and offtopic 68 hear the mistake;
   - steady 58 and offtopic 52 are B5;
   - stuck 20 and offtopic 12 are B7.
3. Bridges (steady 30, 64): true. Their easier wordings are B11.
4. Teach-back and wrap (steady 78-86): true. R1 holds.
5. Pictures (stuck 18, offtopic 26, steering 14): true of what is drawn.
6. Hindi forms: steady 36 lacks its number (B9). Stuck 10 and steering 8 are true, but "jod 8 hai" is graded wrong (B10). Offtopic
   32 is fine.

**Steering 16/18: I agree these are the walk's (M4 kind a).** Row 14 draws e1's answer-board radii view (held split, right panel
`radii`). The second request comes at a keyed check-in after the picture was used. The walk then poses e2's card with no point.
The author tried an `answerViewCaption` and a `pictureBoard`, and neither moved the rows. REPORT should name the cost: the steering
child never hears what a diameter is.

**Steering 14's "rekha" is the walk's.** The line is board-first's own (`board-first.js` 646, "…ki line…"). After the child's
Hindi request at row 7, the twin pass (`lesson-twins.json`, line → rekha) changed its word. The script never says "rekha", and in
Hindi mode the walk used its own line, not the script's `answerViewCaption`.

## For the walk order
- Steering 16/18 and steering 14, as above.
- Help that ends without the question: stuck 26, 40, 66; offtopic 26, 56.
- pointNoFit (8 rows) and thenHelpOtherBoard (4).
- An asked step's `wrongIfMis` is unread: s1 "chord" and s3 "andar"/"bahar" go to the model (confirmed).

## Fix first
1. A1: take OA's name off the drawn radius, and make s1 e2 and the worked lines true of the board.
2. A2: give s2 e3 an uneven answer board, and make its `simpler` and `whyAlt` true of it.
3. B10 and B9: add the invited forms, and put each asking's number in its prompt and `hindi`. Then B4 and B1.

Ready for a judged run: no.
