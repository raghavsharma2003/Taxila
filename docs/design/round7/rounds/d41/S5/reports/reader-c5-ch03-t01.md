# Cold read: c5-maths-ch03-t01 (c5-ch03-t01), round d41 session S5

Script `data/lesson-scripts-staged/c5-maths-ch03-t01.json` at cea0b547. My walk: matrix rc=0, check rc=0, "check done", every
gated predicate 0 (pending: pointNoFit 7, thenHelpOtherBoard 7, workedNoFit 1). Checker: plain rc=1 with only the 8 `sN/eM.quick`
lines; `--standard` rc=0; `--d36` rc=1 with the same 8 quick lines (T36 first turn 58/60), so all three pass under S5-4/M1.
`--all` rc=0. Rows are `<child> <turn index>` in my walk.

## Pass 6: every sentence against the screen held
- **A1 (hunt 4, go-live).** s2 e2's board (`fraction-parts@1`, circle, shade 0) is not taken as the script's board: preselect
  gives the code's `shape@1`. `tests/r7-board-ref.test.mjs` passes 17/17 today, but it reads only `data/lesson-scripts`. Its
  director5 loop, run on this script, misses one board, `c5-maths-ch03-t01 s1 explain1`, so the test goes red when the script
  goes live. I tried other values: shade 1 is taken as the script's board, and so is every other explain board. The point
  says "Sui 12 par ho aur quarter turn clockwise le, toh 3 par rukti hai", which is exactly the shaded 12→3 quarter. Shade 1
  does not draw the card's key (5).
- **B (s1 c2, stuck 54, steady 97).** Two doors, "kiska angle bada?" The board is a bare circle in four parts, and asking
  for a picture gives a bare strip. Nothing on screen shows two doors or two arm lengths. Use the e3 template:
  `angle@1` with two 90° angles, one short and one long (it is not on PICTURE_NONE).
- **B (s3 e1 close, steady 199→205).** The point maps the drawn circle to the clock ("12 se 3, 3 se 6, 6 se 9, aur 9 se 12").
  Then the reason "6 se 9 aur 9 se 12, yaani aadha chakkar" is said over the answer board's shaded 12→6 half, which is
  the other half. One option: ask 12→9 here (shade 3 then matches). Another: keep the board and drop the halves from the
  reason.
- **B (hunt 4, s2 remediation[0].say, steady 135, stuck 62, offtopic 54).** "Ghadi par ungli sui ke raaste chalao: 12 se 1,
  2, 3…" is said over a circle with no numbers. The sentence does not describe the drawing. One line makes all the
  clock-on-circle cards true of what is drawn: "Is gol ko ghadi socho: upar 12, daayein 3, neeche 6, baayein 9", because the
  four cuts end there.
- C: quarter answer boards always shade 12→3 (s2 e2 2→5, s2 c1 4→1, teachback 7→4). The reasons name a quarter, not
  where it is, so I read these as true. Everything else checked is true as held.

## Pass 1
- B (s1 e3 viewCaption, steady 56): "tester" is said for the first time here, and the lesson never says what it is.
- B (s1 bridgeToNext, all four children): "Ghoomne ki maatra quarter turn, aadha chakkar ya poora chakkar hoti hai". This
  leaves out the 3/4 turn the child has just found in the worked example. Something like "…quarter turn ginkar naapte hain"
  would be true.
- C: "gol", "gola" and "gole" for one thing; greetSimpler's "chhota chakkar" is another name for the quarter turn.

## Pass 2
I solved every card and step: each key is the one right answer, and each accept list holds only right answers. C: s2 e1's
accept list lacks "suiyon wali disha", the words its `hindi` asks in.

## Pass 3
- B (s1 e1 close, then the e2 point; steady 39, stuck 14, offtopic 10, steering 26→28): "aadha chakkar poore chakkar ka 2/4
  hai, yaani 4 mein se 2 hisse. Ab 4 mein se 2 hisse bhare hain, yaani 2/4, aadha chakkar." The same fact is said twice,
  back to back, on every path. It was in the before walk too. Cut the e2 point to what is new ("Ek hissa ghoomkar…").
- C: s3 remediation[1].then's answerBoard is its board again, still asking "clockwise ya anticlockwise".

## Pass 4
- B (s2 e3 why, steady 159, offtopic 64): "teen-chauthai chakkar anticlockwise ke baad poore chakkar ka sirf 1/4 bachta hai,
  jo clockwise 1 quarter turn hai". The quarter that is left goes anticlockwise, not clockwise, so the reason mixes the two
  turns. The `whyAlt` ("ek taraf ke 3 quarter aur doosri taraf ka 1 quarter milkar poora chakkar dete hain") is false if the
  two turns are done one after the other (that ends a half turn away). Say it as the drawing shows it: the 3 filled parts one
  way and the 1 empty part the other way together go round the whole circle, so both end at the same place.
- B (s2 bridgeToNext, steady 194): "Har quarter turn mein ghadi ki sui 3 number aage jaati hai". This is said right after
  an anticlockwise card (2→1→12), where the hand goes back. The simpler already has the true word: "chalti hai".

## Pass 5
- **A2 (R6, steady 33, offtopic 6).** After the half-turn remediation, the follow-up card's close says "Aadha chakkar 2/4
  chakkar hai", and its answer board draws 2/4. In the same turn the lesson asks e1 again: "…kitne hisse bharoge?" (key 2
  of 4). The author's R6 fix covered `say`, `simpler` and `sayAlt` only. Take 2/4 out of `then.why` ("aadha chakkar tumhe
  ulti taraf ghuma deta hai, toh peeche wala poster saamne aa jaata hai"), and give `then.answerBoard` something other than
  2/4. s3 remediation[0].then has the same problem (answer board 2/4, "aadha chakkar do quarter hai") before s3 e1 and e2
  are asked again; no child walks that path.
- **A3 (R6, second clause).** s3 c2's named wrong answer "4" is the teachback's key "4", and the teachback's wrong answer
  "10" is c2's key. A child is told "4 sahi nahi" and is then asked a question whose answer is 4. The c2 reason said just
  before it ("10 se 9, 8, 7") also takes the child to 7, where the teachback starts. Give the teachback new numbers (R7),
  for example one that crosses 12.
- B (s1 remediation[0].sayAlt, steady 21→27, stuck 38→40, steering 12→16): "pehle ek quarter turn, phir doosra quarter turn"
  is said straight after `then.simpler` ("ek quarter, phir ek aur quarter"). By then the say has made the same point too,
  so the child hears one idea three or four times. Give it a new handle, for example where her back was.
- B (s2 e3 wrongIfMis "3 quarter turns", offtopic 53→54): this sends the child to the clockwise/anticlockwise remediation
  (a finger on the clock 12→1→2→3, then a 5→8 card). Her mistake is not knowing that the other way round is the rest of
  the circle, and nothing in that remediation speaks to it. R6: route her to the e3 help instead (`whyAltAsHelp` or a hint).
- B (s3 remediation[0], not walked): the say ends "ek-ek quarter gino", and its card then asks "Woh kitne number aage gayi?"
  (key 6). Counting quarters gives 2, which the card refuses (R3).

## New hunts
1. Help wordings:
   - B (s3 e2 `hindi`, not walked): "Is ghoomne mein kitaab ke kone jaise kitne kone bane?" The ends of a half turn make a
     straight line, so the honest answer is "none". Say "kitne right angle" or "kitne quarter".
   - B (s1 yourStep, offtopic 32): the `simpler` and the `hindi` are said in one turn and share the frame "aur uske baad ek
     quarter turn aur liya/hua".
   - C: s2 e3 pointAlt as a hint (steady 153) and s2 yourStep simpler nearly give the answer.
2. Whole answers: nothing found. Told answers: C. The teachback's told answer ends "7 se 6, 5, 4" and never says "4 par"
   (steady 249).
3. Changed lines (all four walks): the new right lines and the s3 c1 reason are said once and are true; for the
   remediation say and the doors card, see A2 and Pass 6.
4. `r7-board-ref`: 17/17 pass, but the live-scripts-only loop would fail on this script (A1). The script has no
   remediation `board`s, so the remediation-board loop has nothing to check.

## The author's items
- Plain and --d36 quick lines read as passing (S5-4): **agree** (M1 now settles membership).
- Clock numbers over plain quarter-cut circles, kept because no clock template exists: **partly agree**. Most reasons are true
  of what is drawn, but s3 e1's close (B) and the s2 remediation say (B) are not. One line mapping 12/3/6/9 to the four
  cuts would cure them at no template cost. A clock template for ST is still worth asking for.
- R6 "the say names no routed card's fraction": **not cured**. The follow-up card's reason and answer board still give e1's
  key (A2).
- s1 c2 fans → doors: **agree** with the reason. Its board is still bare (B).
- thenHelpOtherBoard 7 and workedNoFit 1 are the walk's: **agree**. The script's part is the sayAlt repeat (B above).

## For the walk order
- pointNoFit 7.
- "Ab tum batao, main sun rahi hoon." with the question unsaid: steady 27, stuck 40, offtopic 28, steering 14.
- The English key is spoken inside a Hinglish told line, "Is sawaal ka sahi jawab: the poster": stuck 44, steering 22.
- A picture request at a close is passed over: stuck 17→18.

## Fix first
1. A1: s2 e2's board to shade 1, so that r7-board-ref stays green when the script goes live.
2. A2 and A3: the half-turn follow-up card's reason and answer board give away e1's key; s3 c2's wrong answer and the
   teachback's key are the same number.
3. The doubled 2/4 sentence (steady 39), and s1 c2's bare board.

Ready for a judged run: no
