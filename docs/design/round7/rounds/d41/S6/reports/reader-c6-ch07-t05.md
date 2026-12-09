# Cold read: c6-maths-ch07-t05 (staged, to go live) — round d41, S6

Script at author commit 9fef098b. My walk: `/tmp/claude-0/s/046805458998/scratchpad/S6/reader-c6-ch07-t05/walk/` (matrix rc 0,
check rc 0, every gated predicate 0; pending: pointNoFit 7, ownStepWorkedHelp 2, thenHelpOtherBoard 2). I computed every
board's second view with `altCall` (`server/stagecraft/board-first.js`) and held it against its caption.

## Pass 6: every sentence against the screen it is said over
- **A1. s1 worked `viewCaption`** (stuck 18, said: "drawing karke samjhao" →) "Yahan subah aur dopahar ka paint **do number
  line** par hai, dono 0 se 1 tak 11 barabar gap mein." The view is ONE line in elevenths, marked 2/11 and 5/11. Say "ek hi
  number line par, 2/11 aur 5/11 ke nishaan".
- **A2. "ek patti" over two strips.** s1 e2, s2 e2 and s2 yourStep `viewCaption`: "Yahan wahi line ek patti ban gayi hai, …".
  Each line has two marks, so its view draws TWO strips (7/10 and 4/10; 2/6 and 3/6; 2/12 and 9/12). Any picture request at
  those cards says it. Name the two strips.
- **A3. s2 c3 `viewCaption` and `answerViewCaption`**: "Yahan sawaal aur likha hua jawab pattiyon par bane hain." The view
  draws one strip, 2/7. "1/3 + 1/4" holds two numbers, so it is not drawn. Speak only of the 2/7 strip.
- B1. s3 rem[0] `viewCaption`: "teeno pattiyan ek ke baad ek number line ban gayi hain…". The view is a 0–1 line in quarters
  marked 1/4 and 4/4, not three wholes end to end. It is probably not reached (a picture after the remediation turn draws the
  follow-up card's board, steering 14), but it is untrue if heard (M3).
- B2. s2 e3 and s3 e1 closes said over the example's board, not the card's. Steady 38: "Haan, bilkul theek: 3/5 = 12/20 …" over
  "2/5 = 8/20 | 1/4 = 5/20". Steady 68: "poore 3 + 2 = 5 aur hisse 5/6" over "2 + 1 = 3 | 1/5 + 2/5 = 3/5". These cards have no
  board of their own, so the `answerBoard` is the point's board. Give each an `answerBoard` with the card's numbers. For s3 e1
  that is compare `Poore 3 + 2 = 5 | Hisse 1/6 + 4/6 = 5/6`, which its `pictureBoard` nearly is already (R5).
- B3. s2 e1 `hindi` (offtopic 36, said): "**Upar wali line** par 3/4 tak pahuncho; **neeche wali line** par wahi jagah…". The board
  is one line with quarter ticks above and eighth ticks below (`fractionLine2`), as the point itself says ("Is line par upar
  …, neeche …"). Say "line ke upar 3/4 ka nishaan; uske theek neeche aathve wala nishaan". The `viewCaption` has the same slip
  ("dono lines"): C.
- B4. s2 e3 point (steady 34, all four children): "Line na ho toh **table dekho**: 5 aur 4 dono ki table mein 20 aata hai." It
  is said over a compare board that draws a table of 2/5 = 8/20 and 1/4 = 5/20. "Dekho" sends her to that table, and no
  multiplication table is on screen. Say "5 aur 4 ke pahade socho/bolo".
- C. s1 yourStep `viewCaption` "…aur 7 tak rang": the line view has a mark at 7/11 and no colour. The colour is in the held
  strip beside it. s3 rem[0] say "ab ek poori aur 5/4": the board still draws two whole strips and 1/4 (true as a step, not drawn).
- Hooks are said over a blank board, and every remediation board is drawn under its own say (held pages checked). Hunt 4 below.

## Pass 1: method and words
- B5. **The whole is the litre, not the jug.** s1 rem then-card `simpler` (steady 8, steering 16): "**Jug ke paanchve hisse**
  socho." Its `viewCaption`: "Yahan **jug ka 2/5**…". The card is 2/5 litre + 2/5 litre. In a lesson about what the whole is,
  say "litre ke paanchve hisse".
- B6. s1 hook (all four children, first turn): "Ek cake barabar hisson mein kata hai, aur do dost usmein se hisse lete hain."
  The next sentence is "Is patti ke 8 barabar hisse hain…". The friends never come back, so the hook promises a scene the turn
  does not use (LESSONS, first turn). Give it one sentence the strip then does: parts of a cake coloured or taken, counted.
- C. The LCM gets a third name in s2 e3 `pointAlt`: "milne ka number". The rest of the script says "table mein … aata hai" or
  "pehla common number". The `hindi` lines use "bhaag" for a part ("3/8 bhaag par rang"), where t03 uses "bhaag" for divide.
  Otherwise the script uses t01/t03's words for the same things: patti, rangeen, upar/neeche ka number, nishaan, gap.
  S2 "tulna" does not apply here: the script has no compare, and "milao" always means putting parts together.

## Pass 2: every card solved
All keys are right. **New numbers:** s1 c2 is 1/8 + 2/8 + 2/8 = 5/8, and 5/24 is the across-sum. s2 c1 is 3/5 + 1/3 =
9/15 + 5/15 = 14/15, and 4/8 is the across-sum. Its `whyAlt` ("4/8 litre usse kam hai") is true: 0.5 < 0.6. Neither key is
said earlier with its numbers, and neither named wrong answer is the next card's key. The others check: 7/8; 2/10 = 1/5;
7/11, 4/11; 8/9; 6/8; 4/6 = 2/3; 7/20; 12; 11/12; 3/8; 7/12; 4/9; 7/10; 5 5/6; 3 2/4; 4 4/7; 4 1/6; 2 2/3; 4 5/12; 2 5/8;
2 2/6; 3 3/4; teach-back 9/10. No card repeats a kit ladder item.
- B7. **s3 e2 accepts "2 6/4".** That is the form a child gives who did not carry 4/4 into a whole, which is the card's own
  point (`did`: "hisson se bana naya poora poore mein joda"). Drop it from `accept`. Keep 14/4 and 7/2.

## Pass 3: boards under the sentences said after an answer
B2 above. Every other close fits its answer board. Compare cards keep their posed board as the answer board, as the author
set by rule.

## Pass 4: numbers and reasons again
- B8. s3 e1 `whyAlt`: "neeche ka 6 do baar jodne se 12 nahi banta". As said, it is false: 6 + 6 is 12. Say what is meant:
  "chhathe hisse jodne se neeche 6 hi rehta hai; 6 aur 6 jodna galti hai."
- C. s3 e3's example 3 1/5 − 1 3/5 = 1 3/5 gives back the number taken away (steady 70), so a child may hear a slip.
  s2 worked close "…aur 11/12 ek cup se kam hai" adds a check that is not the reason.

## Pass 5: help against the wrong answers that reach it
- B9. **The same handle three times: "the sum is smaller than what you started with".** Stuck 60 (rem say: "5/12 toh 4/5 se
  bhi chhota"), stuck 62 (then-card `whyAlt`: "2/7 usse kam hai"), stuck 66 (s2 e2 `whyAlt`: "2/8 toh 1/2 se bhi kam hai").
  Steady 54 → 58 does it again on c3 (`whyAlt` "…jawab ek bhinn se bhi chhota", which is also vague). Give s2 e2 and c3 their
  own way in, for example the line: "1/2 = 3/6, ek gap aage" / "1/3 aur 1/4 baarahve hisson mein". Each simpler already has one.
- B10. **Remediation wordings at the follow-up card** (steering 18, 22; pending thenHelpOtherBoard). Steering 18: "Rang bharne
  se patti na lambi hoti hai, na uske hisse kat-te hain…". It is said at the jug card, where milk is poured and nothing is
  coloured. It is true of the strip on screen and not of the card's act. R4's exception applies: `sayAlt`/`simpler` can be
  made true at both turns at no cost ("Kuch aur milane se hisse chhote nahi hote; paanchve paanchve hi rehte hain").
- Remediation `say`s reach the wrong answers that route to them: 7/16 and 8/18 reach "6 hi hain, 12 nahi"; 3/8 and 6/8 reach
  "sirf neeche badalne se 2/10"; 5 3/7 reaches "1/4 se 3/4 nahi nikalta". The bridge easier wordings are present facts, then
  what comes next in new words (R2).

## New hunts
1. **Help wordings over their screens.** A1–A3, B1, B3, B5, B10 above. Each `simpler` ends on what its card asks (R3). The
   `hindi` lines keep the numbers. stuck 24 / offtopic 18 (the worked `simpler` at the own step ends "Ab tum batao" with the
   question unsaid) are the walk's (R4) and true there.
2. **Whole answers after "Haan, sahi hai".**
   - B11. Improper forms are accepted and never tied. Steady 82: the child says "8/3 kg", and the close says "…toh 2 aur 2/3 kg
     bacha". Steady 84: "53/12", and the close says "…4 aur 5/12 km". The same holds for 21/8, 25/6, 35/6, 32/7, 15/4. End
     each s3 `why` on the other form ("…2 aur 2/3 kg, yaani 8/3").
   - B12. **s3 worked step 2 accepts a method word** ("sixths", steady 77), and its confirm never says the step's result. Steady
     78: "Haan, chhathe: 3 aur 2, dono ki table mein 6 aata hai. Phir chhathe hisse jode: 4/6 + 3/6 = 7/6 km." "2/3 = 4/6 aur 1/2 =
     3/6" is never spoken. Put it in the `right` line.
   - B13. **The s3 worked close says no reason** (steady 80): "Toh poora jawab: poore aur hisse jod kar Sunita kul 4 1/6 km paidal
     chali." Its `why` shares the answer's words and is dropped (LESSONS). The own step's why (3 + 1 = 4) is not said either,
     because she was right first time. Rewrite the `why` in other words, e.g. "7/6 km = 1 1/6 km, toh 3 + 1 = 4 poore km".
3. **Changed sentences, heard with the turn before.** Nearly every line is new (changes file). Each is said once per path, and
   s1/s2 closes say their reasons. The losses are B12 and B13.
4. **Board-ref test.** `tests/r7-board-ref.test.mjs`: 17/17 pass, but it reads only `data/lesson-scripts/`, so today it says
   nothing about this script. Its two checks, run on this script by hand: 5/5 remediation boards are "spoken" by their say,
   and 13/13 explain and remediation boards are preselected as the script's and taken. Its count is a lower bound
   (`n >= 45`). Each remediation `say` speaks its drawing.

## Rulings heard
M6: every worked example has an asked step (s1 7/11, s2 12, s3 chhathe). M3: the s3 compare captions have no view (dead
text) and are true of their held boards. M7: no read-aloud card. R1: the ack forms are as t03's. Steady 92 ("thoda mushkil
tha" → "Hmm, ab mujhe pata chal gaya.") is fine.

## For the walk order (R4)
pointNoFit (pending) on steady 64, stuck 4/46, steering 4/44, offtopic 32/50: an aside reply or start line comes before a
point, and the point ends on a check-in. ownStepWorkedHelp on stuck 24 and offtopic 18.

## The author's "rows a cold reader should hear first"
- Steady 4, 46, 54, 72 (remediations): each is true of its own board and ends on its card. The faults are in what follows:
  46 is fine; after 54 comes B9 (steady 58); 4's follow-up card has B5/B10; 72's "5/4" is not drawn (C).
- Steady 68, 70: 68 has B2 (the reason over "2 + 1 = 3"); 70 is long but whole, with the C on 1 3/5.
- Steady 76 (68 words): heard whole. The next turn, 78, is B12.
- Steady 40: heard. The told step never says the ×3/×2 it used, but the own step states 9/12 and 2/12 (C).
- Stuck 24: the walk's (R4), true there.
- Steering 18–22: not cured. The wording is true of the strip but not of the jug card (B10). Steering 16 also has B5.
- Steady 90: teach-back and wrap are fine.

## Three things to fix first
1. The picture captions untrue of their views: A1 (s1 worked "do number line"), A2 (s1 e2, s2 e2, s2 yourStep "ek patti" over
   two strips), A3 (s2 c3 ×2), and B1.
2. s3's worked example and cards: the step-2 confirm says 2/3 = 4/6 and 1/2 = 3/6 (B12); the close says a reason in other
   words (B13); s3 whys tie the improper forms they accept (B11); drop "2 6/4" (B7); and fix the false "6 do baar jodne se 12
   nahi banta" (B8).
3. Help that is the same thing again or about another act: a new way in for the s2 e2 and c3 `whyAlt` (B9); remediation
   `sayAlt`/`simpler` true of pouring at the jug card, with "litre ke paanchve" in place of "jug ke paanchve" (B10, B5); and
   "table dekho" (B4) and "upar/neeche wali line" (B3).

Ready for a judged run: no
