# Cold read: c6-maths-ch07-t05 (staged, to go live) — round d41, S6

Script at 9fef098b. Walk: `/tmp/claude-0/s/046805458998/scratchpad/S6/reader-c6-ch07-t05/walk/`: rc 0/0, every gated
predicate 0 (pending: pointNoFit 7, ownStepWorkedHelp 2, thenHelpOtherBoard 2). Each board's second view was computed with
`altCall` (`server/stagecraft/board-first.js`) and held against its caption.

## Pass 6: sentences against the screen
- **A1. s1 worked `viewCaption`** (stuck 18, said after "drawing karke samjhao"): "Yahan subah aur dopahar ka paint **do number
  line** par hai…". The view is ONE line in elevenths, marked 2/11 and 5/11.
- **A2. "ek patti" over two strips**: s1 e2, s2 e2, s2 yourStep `viewCaption` "Yahan wahi line ek patti ban gayi hai…". Two
  marks give two strips (7/10 and 4/10; 2/6 and 3/6; 2/12 and 9/12). Any picture request at those cards says it.
- **A3. s2 c3 `viewCaption`/`answerViewCaption`**: "sawaal aur likha hua jawab pattiyon par…". The view draws one strip: 2/7.
  "1/3 + 1/4" holds two numbers and is not drawn.
- B1. s3 rem[0] `viewCaption` "teeno pattiyan ek ke baad ek number line…". The view is a 0–1 line in quarters marked 1/4 and
  4/4. It is likely unreached (a picture there draws the follow-up card, steering 14), but untrue (M3).
- B2. **Closes over the example's board, not the card's.** Steady 38: "3/5 = 12/20 …" said over "2/5 = 8/20 | 1/4 = 5/20".
  Steady 68: "poore 3 + 2 = 5 …" said over "2 + 1 = 3 | 1/5 + 2/5 = 3/5". s2 e3 and s3 e1 have no board of their own. Give each
  an `answerBoard` with the card's numbers; s3 e1's `pictureBoard` nearly is one (R5).
- B3. s2 e1 `hindi` (offtopic 36): "**Upar wali line** par 3/4 tak pahuncho; **neeche wali line** par…". It is ONE line with ticks
  above and below, as the point says. Say "line ke upar 3/4 ka nishaan, uske theek neeche…". The `viewCaption` "dono lines": C.
- B4. s2 e3 point (all four children): "Line na ho toh **table dekho**: 5 aur 4 dono ki table mein 20 aata hai." It is said
  over a compare board that looks like a table (2/5 = 8/20, 1/4 = 5/20), and no times table is drawn. Say "pahade socho".
- C. s1 yourStep caption "…aur 7 tak rang": the line view has a mark, and the colour is in the strip beside it. s3 rem[0]
  "ab ek poori aur 5/4": the board still draws the strips before they are opened.

## Pass 1: method and words
- B5. **The whole is a litre, not the jug**: s1 then-card `simpler` (steady 8, steering 16) "**Jug ke paanchve hisse** socho".
  The `viewCaption` says "jug ka 2/5". Say "litre ke paanchve hisse".
- B6. s1 hook (every child's first turn): "Ek cake barabar hisson mein kata hai, aur do dost usmein se hisse lete hain." The
  next sentence is the strip, and the friends never return. The hook promises what the turn does not do (LESSONS).
- C. A third name for the LCM in s2 e3 `pointAlt` ("milne ka number"). The `hindi` lines use "bhaag" for a part, where t03
  uses it for divide. Otherwise the script uses t01/t03's words (patti, rangeen, upar/neeche ka number, nishaan, gap).
  S2's "tulna" does not apply: there is no compare, and "milao" always means putting parts together.

## Pass 2: cards solved
Every key is right. **New numbers:** s1 c2 is 1/8 + 2/8 + 2/8 = 5/8, and 5/24 is the across-sum. s2 c1 is 9/15 + 5/15 = 14/15,
and 4/8 is the across-sum; 4/8 < 3/5, so its `whyAlt` is true. Neither key is said earlier, neither wrong answer is the next
key, and no card repeats a ladder item.
- B7. **s3 e2 accepts "2 6/4"**, the form of a child who did not carry, which is this card's point. Drop it; keep 14/4 and 7/2.

## Pass 3
B2. Compare cards keep the posed board as the answer board, by the author's rule; those closes fit.

## Pass 4
- B8. s3 e1 `whyAlt` "neeche ka 6 do baar jodne se 12 nahi banta" is false as said (6 + 6 = 12). Say "neeche 6 hi rehta hai;
  6 aur 6 jodna galti hai".
- C. In s3 e3's example (3 1/5 − 1 3/5 = 1 3/5), the answer equals the number taken away. The s2 worked close adds "…11/12 ek cup
  se kam hai", which is not its reason.

## Pass 5: help against the answers that reach it
- B9. **One handle three times** ("the sum is smaller than what you began with"): stuck 60 (rem say "5/12 toh 4/5 se bhi
  chhota"), stuck 62 (then `whyAlt` "2/7 usse kam"), stuck 66 (s2 e2 `whyAlt` "2/8 toh 1/2 se bhi kam"). Steady 54 → 58 does it
  again for c3 ("ek bhinn se bhi chhota", vague too). Give s2 e2 and c3 a way in of their own (the line: 1/2 = 3/6, one gap on;
  twelfths).
- B10. **Remediation wordings at the jug card** (steering 18, 22): "Rang bharne se patti na lambi hoti hai…" is said where milk
  is poured. R4's exception applies: make `sayAlt`/`simpler` true of both acts ("kuch aur milane se hisse chhote nahi hote…").
- The `say`s hear the wrong answers that route to them. Bridge easier wordings meet R2.

## New hunts
1. Help wordings: A1–A3, B1, B3, B5, B10. Each `simpler` ends on its card's ask (R3). Stuck 24 and offtopic 18 are the walk's.
2. Answers after "Haan, sahi hai":
   - B11. Improper forms are accepted and never tied to the mixed form said back. Steady 82: "8/3 kg" → "…2 aur 2/3 kg bacha".
     Steady 84: "53/12" → "…4 aur 5/12 km". The same goes for 21/8, 25/6, 35/6, 32/7, 15/4. End each s3 `why` on "yaani 8/3"
     and so on.
   - B12. **s3 worked step 2 takes a method word** ("sixths", steady 77). Its confirm (steady 78: "Haan, chhathe: 3 aur 2, dono ki
     table mein 6 aata hai. Phir chhathe hisse jode: 4/6 + 3/6…") never says 2/3 = 4/6 and 1/2 = 3/6. Put that in `right`.
   - B13. **s3 worked close has no reason** (steady 80): "Toh poora jawab: poore aur hisse jod kar Sunita kul 4 1/6 km paidal
     chali." Its `why` shares the answer's words and is dropped, and the own step's 3 + 1 = 4 is unsaid (right first time).
     Re-word: "7/6 km = 1 1/6 km, toh 3 + 1 = 4 poore km".
3. Changed sentences, with the turn before: almost every line is new. Each is said once per path; the losses are B12 and B13.
4. `tests/r7-board-ref.test.mjs` passes 17/17 but reads only `data/lesson-scripts/`, so it says nothing of this script yet.
   I ran its two checks on this script: 5/5 remediation boards are spoken by their say, and 13/13 explain and remediation
   boards are preselected and taken. The count is a lower bound (`n >= 45`). Every remediation `say` speaks its drawing.

Rulings heard: M6 (asked steps in all three worked examples), M3 (the s3 compare captions have no view and are true of the
held board), R1 (steady 92 is fine). M7 does not apply.

## For the walk order (R4)
- pointNoFit: steady 64, stuck 4/46, steering 4/44, offtopic 32/50.
- ownStepWorkedHelp: stuck 24, offtopic 18.

## The author's "rows a cold reader should hear first"
- Steady 4/46/54/72: each is true of its board and ends on its card. After 54 comes B9; 4's follow-up card has B5/B10;
  72's "5/4" is not drawn (C).
- Steady 68: B2. Steady 70: long but whole.
- Steady 76: heard whole; the next turn has B12.
- Steady 40: heard. The ×3/×2 is never said, but 9/12 and 2/12 are (C).
- Stuck 24: the walk's.
- Steering 18–22: not cured (B10); 16 has B5.
- Steady 90: fine.

## Three things to fix first
1. The picture captions untrue of their views: A1, A2, A3, and B1.
2. s3: confirm the conversions in the step-2 `right` (B12); a close reason in other words (B13); tie the improper forms (B11);
   drop "2 6/4" (B7); fix the false 6 + 6 line (B8).
3. Help that repeats or is about another act: new handles for the s2 e2 and c3 `whyAlt` (B9); jug-card wordings true of
   pouring, with "litre ke paanchve" (B10, B5); "table dekho" (B4); "upar/neeche wali line" (B3).

Ready for a judged run: no
