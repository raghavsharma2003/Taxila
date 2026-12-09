# Cold read: c7-ch03-t01 (c7-maths-ch03-t01, staged, class 7), round d41 S7

Script at 277674244. My walk: scratchpad `s7/reader-c7-ch03-t01/walk` (matrix rc 0, check rc 1: the one gated row is offtopic 28
replyPointCardNext, already with main). Checker: 0 in all three modes. Hunt 4 (optional): `tests/r7-board-ref.test.mjs` 17/17 pass.

## Pass 6: every sentence against the screen

**A1. `skills[1].remediation[1].say` (same-digit) uses rows that do not exist yet.** It is reached first from s2 e3, the gullak
card, which comes before the rangoli worked example. Stuck 56 / offtopic 46: child "0 paise" → "Point ke theek baad wala ank
poori rows ginta hai. Wahan 0 ho toh ek bhi poori row nahi bharti, sirf akele khaane." The screen shows ₹0.2 | ₹0.02 with its
paise rows. No grid has been drawn or named yet, so "rows" and "akele khaane" have not been taught. Her mistake was about paise,
and she does not hear it. The say must speak of the place, and of paise, to a child coming from any of its three cards (e3, c1,
c3). For example: "Point ke theek baad wali jagah tenths ginti hai. Wahan 0 ho toh ek bhi tenth nahi: ₹0.02 mein das paise ka
ek bhi sikka nahi, sirf 2 paise." The current paise `sayAlt` could become the say.

**B1. The s2 rangoli has no grid on screen.** The told step "Ek poori row ke 10 khaane rangoli ka ek tenth hain" and the
yourStep help ("Har poori row…", steady 40, stuck 66, steering 56, 58) are said over a two-column table: "rangoli 100 khaane |
rangeen 47 khaane". The `then` card of `remediation[1]` ("Ek 10 × 10 grid par 0.06…") has the same problem. No existing
template draws a 10 × 10 grid: area-grid draws its grid only up to 12 × 8, and fraction-parts goes up to 12 parts. See
Questions.

**B2. A picture request gets the table read back, or a caption that does not name what is drawn.** viewCaption must be true of
the view that is drawn.
- Offtopic 29→30 (s2 e1, no second view): "Board par baayein likha hai ki 1 m mein 100 cm hain…", which is the board read back.
- Steering 13→14 (s1 `then`, laal/neeli): the screen splits, and the right panel draws only neeli's 1/2 bar. The caption reads
  the table back: "Baayein laal rassi ka naap likha hai, daayein neeli ka."
- Not walked, but computed with `altCall`: s1 c2, the s2 worked example, s3 e2, s3 c1 and the teach-back all draw a to-scale
  view. Their captions all say "…likha hai" about the table.
- The round view turns a length into a circle: "Yahan ek metre gol bana hai" (s1 e1, s1 c1) and "ek centimetre gol" (worked
  example).

Each caption should name the drawing ("Daayein neeli rassi ka aadha metre patti par bana hai"). Where no view exists, add a
`pictureBoard` with a `pictureCaption`, or change the board (R5).

**B3. The s1 worked boards never draw the 3 whole cm.**
- The problem and its told step are said over one bar of ten parts.
- The picture (steady 18, stuck 18), given just after "3.10 cm", is "Yahan ek centimetre gol bana hai…". It gives nothing
  towards 3.4.
- The close says "rubber 3 4/10 centimetre yaani 3.4 cm" (steady 20) over a bar with only 4/10 shaded.

The answerBoard could be `number-line-zoom@1` {value: 3.4}. The picture needs something the bar does not show.

**B4. s2 e3 (gullak): the point and the board have already done the card.** The point says "yaani 20 paise … yaani sirf 2
paise", and the board shows "20 paise" and "2 paise". The card ("Kitne paise bache?") is then only 20 − 2. R7 allows new
numbers here. For example ₹0.5 − ₹0.05 = 45 paise, with its own `ask.board` that has no paise rows.

## Pass 1: method and words
- B5. `skills[2].explain[1].ask`: "Is 6 cm ki dori…" (steady 70). No dori was ever named; the point spoke of 6 cm. Say "Ek 6 cm
  ki dori…".
- C1. "Ek bel metre ka 9/10 lambi hai" and "Patang ki dor ka ek hissa metre ka 49/100 lamba hai" are awkward aloud. Better: "Ek
  bel ki lambai metre ka 9/10 hai."
- C2. The bottom of a fraction has two names: "denominator" in both no-fraction-link remediations, "neeche ka number / neeche
  wala" in the whyAlts.
- C3. Two pencils in successive turns: 0.23 m (s2 e1) and 0.25 m (s2 rem[0] `then`, steering 42–46).

## Pass 2: each card solved
All keys are right. Solved: 7/10, 2.3, 3.4, 0.9, 1.4, neeli, 23/100, 8, 18, 0.47, 10, 0.49, 30, pencil, 6, 1.3, 0.09, 3.7,
₹3 8 p, 2.07, 0.03, 54, 2.54, 40, pen, 75.
- **B6. Teach-back: the key equals a given.** Mez 0.75 m = 75 cm, and 150 − 75 = 75. A child who only converts the mez gets
  "right", and `accept` also takes "0.75 m". R7 allows new numbers. For example mez 0.68 m → 82 cm; accept "0.82 m".
- **B7. s2 c3 (ribbon): the board does both steps.** The board says "ribbon: 3 tenths" and "1 tenth: 10 hundredths". The
  prompt's own given ("1 m mein 100 hundredths") is used by neither the board nor the reason. Drop the given, or make the board
  speak it.
- C4. `accept` takes another unit: s3 e1 "130 cm" and s3 c3 "254 cm", although both ask "kitne metre".

## Pass 3: boards under what is said after an answer
- C5. s3 e1: "1.3 m" is said over the 1.25 mark. The answerBoard could be {value: 1.3}.
- C6. s3 e3: the card's board differs from the point's board only by "1/10 cm", so the board changes mid-turn for nothing
  (steady 72).

## Pass 4: numbers
Every comparison and sum was recomputed. All true.

## Pass 5: remediation and help against the path
- **B8. The same idea three times running.** Steering 10, 16 and 18 hear the s1 remediation's say, then its `sayAlt`, then its
  `simpler`. All three say "the first digit counts how many of the 10 parts". She answers "dono barabar" each time.
  - The `simpler` of s2 rem[0], s2 rem[1], s3 rem[0] and s3 rem[1] is its own say again in a few words.
  - The coins `sayAlt` of s3 rem[1] (steady 86) is the say again.
  - Each needs another way in. The `then` simplers ("0.2 ko tenths mein socho. Aadha metre kitne tenths…") show the kind.
- B9. `skills[0].remediation[0].say` speaks only of "metre". It is routed from the cm worked step: stuck 19→20, child "3.10
  cm". Say "metre ya centimetre", or say it of a whole in 10 parts.
- B10. s1 `bridgeToNext.simpler`, second sentence: "Aage har tenth ko 10 aur chhote hisson mein todenge." This is the bridge's
  own first sentence again (stuck 42, steady 26).
- B11. s2 e1 `pointAlt`: "Rangoli ke 100 khaanon mein…" (stuck 48). It names a rangoli no child has met yet.
- B12. s2 rem[1] `sayAlt` (offtopic 50), said as help at the grid card, ends on paise and never comes back to khaane.

## The new hunts
1. **Help wordings.** Over every screen they can be said over, all are true except those above: A1, B1, B2, B11, B12. None
   gives the key. The helps that end "Ab tum batao" with the question unsaid are the walk's (listed below).
2. **Whole answers.** "3 4/10 yaani 3.4", "47/100 = 0.47" and "2 m 7 cm yaani 2.07 m" are all tied with "yaani". Method words
   are confirmed with their result.
3. **The author's sentences, heard with the turn before.** **B13. The s3 worked close lost its reason** (steady 77→78): "Haan,
   bilkul theek. Toh poora jawab: almaari 2 m 7 cm yaani 2.07 m oonchi hai." The walk took closeShort. The base walk said the
   reason ("7 cm sirf 7 hundredths metre hai…"). Cut the `why` (or the `answer`) until the close says it, then walk again to
   check.
4. **Board-ref test.** Passes; see the head of this report.

## The author's changes
- **Worked examples cut to one told step.** Cured: length, questionThreeRunning, reaskNoForm. The s2 board no longer gives
  away "4 rows | 7 khaane", and the s1 shade 4 → 0 no longer draws the key. Cured by something worse at s3: the close lost its
  reason (B13).
- **Hindi forms, reasks, did, whyShort, whyAlt.** Cured. Heard well in stuck 10, steady 36, offtopic 32 and steering 8.
- **Captions.** Written against the table, not against the view (B2).
- **First turn 60/60, joints into remediations.** Cured (firstTeachLong, missRemediationJoint).
- **Teach-back added.** The numbers coincide (B6).
- **Wrap.** Meets R1.
- **Side effects, pending only.** thenHelpOtherBoard 2 → 5 and ownStepWorkedHelp 0 → 2 (walk's, below).

## For the walk order (R4)
- **offtopic 28 replyPointCardNext.** Gated, known. Main has it.
- **Help ending "Ab tum batao" with the question unsaid:**
  - thenHelpOtherBoard: steady 8, 86; steering 16, 18; offtopic 50
  - ownStepWorkedHelp: stuck 26; steering 58
- **returnColdAfterVerdict:** offtopic 34; steady 66; steering 26.
- **pointNoFit:** park, start and aside lines push the card out. Steady 62, 68; steering 4, 28; stuck 4, 46; offtopic 36.
- **The first wrap form:** "Hmm, ab mujhe pata chal gaya." said to "mujhe laga aisa hi hoga" (steady 98).
- **The afterKeyReturn line:** "Koi baat nahi, yeh phir aayega" (steering 24).

## Questions for main
1. **A hundred grid cannot be drawn.**
   - What: no template draws a 10 × 10 grid. area-grid draws a grid only up to 12 × 8, and fraction-parts goes up to 12 parts.
   - Where and rows: the s2 rangoli worked example and the rem[1] `then` card are taught over a table (B1).
   - What I would do: keep the words, which state the grid themselves, give each a `pictureBoard`, and keep the tenths that
     can be drawn on `number-line-zoom@1`. Or Studio adds a grid.

## Fix first
1. A1: rewrite the same-digit remediation's say so a child coming from the gullak card can follow it.
2. B6 and B4: new numbers where the card's own givens already hold its answer (the teach-back, the gullak).
3. B13 and B3/B2: the s3 close must say its reason again, and the s1 worked boards and the picture captions must show what
   they claim.

Ready for a judged run: no
