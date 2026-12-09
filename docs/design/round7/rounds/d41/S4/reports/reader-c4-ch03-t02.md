# Cold read: c4-maths-ch03-t02 (round d41, S4, staged, to go live)

Script `data/lesson-scripts-staged/c4-maths-ch03-t02.json` at 16fc8d43b. My walk:
`/tmp/claude-0/s/270297527662/scratchpad/d41/r-c4-ch03-t02/` (matrix rc 0; gate: steering 16 `noPictureThenBoard` and
`pictureDrawn`, 18 pending). Checker: plain, `--standard`, `--d36` all exit 0. Rows are the walk JSON's row numbers.

## Pass 6: every sentence against the screen

**A1. s2 `remediation[1].say`, heard over the board it routes from.** Steady 46, after "Dugne hote pattern 2, 4, 8, 16
ka agla number kaunsa hai?" / "18": "1, 3, 7, 13 ke kadam ek-ek karke dekho: 2, phir 4, phir 6. Kadam barabar nahi, par
har baar 2 badhte hain…". The screen is still e2's line 2 → 4 → 8 → 16 with hops +2, +4, +8 (the then-card's scale comes
at the card). "Dekho" points at a list that is not drawn, beside a drawn list that starts the same way (+2, +4) and then
shows +8 where she hears 6. A child who just missed doubling hears "steps grow by 2" over a doubling line. Offtopic 52 and
steering 50 hear it after e3's "12" over 1 → 3 → 6 → 10: she hears "1, 3, 7" while 1, 3, 6 is drawn. The say must speak of
nothing that is not drawn, or speak of what is. Every routing card (e2, e3, c2 and c3 in s2) is a "pehla kadam" answer
(16 + 2, 10 + 2, 32 + 4, 22 + 3). So a general say fits, e.g. "Sirf pehla kadam dekh kar agla number mat bolo. Aage ka har
kadam bhi naapo: kadam badal sakta hai, ya number dugna ho sakta hai." (not s1's frame "Har do numbers ke beech ka kadam
likho"). `sayAlt` and `simpler` already say this without a list. The author's report names this row, but the script does
not cure it.

**B1. s1 e2 `answerBoard`.** Steady 22 / stuck 20 / offtopic 22 / steering 18: "…12 + 5 = 17 aata hai" is said over the
uncorrected line 2 → 18 with "+6". The answer board shows nothing of the answer. `number-line-hop@1 {start 2, hops [5,5,5],
mark {land: true}}` draws and rings 17 (this layout passes the template's range rules).

**B2. s3 calendar cards' boards (c1, c2, `remediation[0].then`).** Each is a 0–30 scale with one mark (8, 14, 20). Every
one of these cards asks "theek neeche" (c2 asks "ek hafta pehle"). The only geometry drawn is "next along the line", which
is the +1 misconception the cards target. Nothing on screen shows "below". e2's `pictureBoard` (Monday | Tuesday columns)
shows that this can be drawn. A `table@1` week (one row of dates, a row of "?" under it) is one way, inside R5.

**B3. s3 e1 board (`shade-grid@1` 1×3).** The template draws each cell as its own square, inset inside one frame, so each
shared wall shows as two lines. Steady 66: "har agla square ek teeli pichhle se share karta hai" and the card's `simpler`
"Board ke 3 squares ki teeliyan gin lo" cannot be counted off this board as 10. `area-grid@1 {w 3, h 1, mode "perimeter"}`
draws shared walls, but it writes side labels. The fixer should check what it shows.

The other boards are true under their sentences.

## Pass 1: method and words
One word per idea (kadam, niyam, dugna, aadha, tareekh); one method (check every step, carry the rule).
- **A2. s2 `remediation[0].say`, its new clause.** Steady 54. The turn before ends "Ghatna barabar nahi, par har number
  pichhle ka aadha hai… 12 ke baad kaunsa number aayega?" and the child says "24". She then hears: "Agla number aakhri
  number se bhi chhota hoga, utna hi kam jitna har kadam pe hua." That is false for the halving list that routes here
  (worked `yourStep`, `targets` only-increase, `wrongIfMis` 24). Its drops are 48, 24, 12, and "utna hi kam" from 12 gives
  0. It contradicts the told step one turn earlier. Before the round this say had no such clause ("…agla number bhi chhota
  hi hoga"), so this is a cure made worse. Either cut the clause to a line true of halving and of −7 (keep `simpler` a
  different wording), or re-route the own step's 24 (R6) and walk it by hand.

## Pass 2: cards solved
Every key solves (23 cards and the teach-back's 45); accept lists hold only right answers; short reasons fit them.

## Pass 3: boards under every later sentence
- **B4. s2 c2 `viewCaption`:** "har level ke coins par nishaan hain". The scale marks 8, 16 and 32, not 4. Say "pichhle
  teen level".
- C: the s3 worked `viewCaption` "mahine ke 31 din … likhi hain". The board writes the words "31 din", not the days.

## Pass 4: numbers
All sums and differences recompute. C: s1 c2 `why` "pehla, doosra aur chautha, 23 se 29, 6 ke hain" reads as if all three
steps were 23 to 29. Write "pehla, doosra aur chautha kadam 6 ke hain".

## Pass 5: routing, joints, bridges
- A1 and A2 above.
- **B5. s3 `remediation[0]` heard by c2's "13"** (a week BEFORE the 14th). The say and the `sayAlt` speak only of the
  date below, "7 din baad", and the follow-up card goes forward. Her backward step is never named. One clause would cover
  it: "…aur theek upar wali 7 din pehle".
- Bridges meet R2; wrap `ack` forms meet R1; `asidePark` forms are true.

## The new hunts
1. **Help wordings.** Every `hint`, `simpler`, `pointAlt` and `pictureCaption` heard in the walk is true of its screen,
   and each is a different way in. Exception: B3's "gin lo". C: the roti `pointAlt` (s2 e2) names two cuts and then
   "phir 8", which needs a third cut.
2. **Whole answers and reasons.** **B6. The s3 worked close loses its reason** (steady 74): "Sahi jawab. Toh poora
   jawab: Tuesday ki tareekhein hain 2, 9, 16, 23 aur 30. Chalo, ab tumhari apni baari. Calendar pe 8 tareekh…". The
   `why` "30 ke baad agla Tuesday 37 tareekh hota, par mahine mein sirf 31 din hain" is dropped because it does not fit
   in the turn with the c1 card (closeShort). The own step's `why` is not said either. Why 30 is the last Tuesday, the
   one reason the problem gives 31 days, is never heard. Before the round the close said "30 + 7 = 37 mahine ke 31 din se
   aage hai". Shorten the `why` (for example "37 tareekh is mahine mein nahi aati") and walk again to confirm it is said.
3. **Changed sentences in the walk.** First turn, s1 and s2 worked turns, s3 e2's short card (Monday the 11th makes the
   12th a Tuesday), teach-back and wrap: heard as written. Lost: B6's reason; new and false: A2's clause.
4. **Staged, to go live.** `tests/r7-board-ref.test.mjs` passes (17 of 17), but it reads `data/lesson-scripts` only, so
   today it says nothing of this script. Its director5 loop run on this file: 7 explain boards, no misses. Remediations
   have no own `board`: each say is spoken over the routing card's board (A1, A2).

C: the s3 cricket hook ("practice har Saturday… 6 tareekh") is a date with nothing after it about dates; the next point
is matchsticks. No child hears it. C: the teach-back's `reask` repeats the prompt's tail ("…54 ke baad kaunsa number
aayega"; steady 90, pending `repeatedAuthored`). It can be reworded at no cost (R4's exception). C: s1 c2's board pairs
"pehla, doosra / teesra, chautha", and its `answerBoard` is the same.

Main's addition (M2): all three told steps run over S4-R2's 10 words (15, 19 and 14). Asked steps go to the fixer.

## The author's rows: steering 16, `noPictureThenBoard` and `pictureDrawn`
**The walk's: right.** At row 14 the e1 `pictureBoard` (compare) answered "drawing karke samjhao". Row 16 answers "ek aur
picture dikhao" with the noPicture form, "Chalo, ab agli baat par chalte hain", and e2's point, whose board goes up at
the point (char 78). That breaks C1, which keeps a board change in a no-picture turn only at the card. `pictureDrawn` is
the same decision read from the other side: the plan names e2's board, and the held page is still the picture. A script
field cannot cure either:
- `viewBoardOf` returns null for every template this lesson uses (number-line-hop, number-line-scale, compare,
  shade-grid). There is no second view to give.
- A card carries one `pictureBoard`.
- Removing e1's picture moves the fault to row 14, adding `pictureCaption` (the author's walk w1 shows this).
- Where the next point's page goes up is the walk's choice.

List it for the walk order: "a no-picture turn that goes on to the next point: the point's board goes up at the point
(or the predicate's card exemption covers a point)". I would not change it in the script.

## For the walk order (R4), seen in my walk
- Stuck 18: the picture turn ends "Ab tum batao" with the question unsaid.
- `ownStepWorkedHelp`: stuck 24, offtopic 26.
- `thenHelpOtherBoard`: help in the remediation's own wording at its follow-up card, three of them a `sayAlt` ending "Ab
  tum batao" (steady 82; stuck 36, 38, 60; steering 54).
- `pointNoFit`: 10 rows.

## Three things to fix first
1. A1: s2 `remediation[1].say`, a general say with no list of its own that collides with the board up.
2. A2: s2 `remediation[0].say`, cut "utna hi kam jitna har kadam pe hua", or re-route the halving own step.
3. B6: shorten the s3 worked `why` so the close says it. Then B1 (s1 e2 answer board) and B2 (the calendar boards).

Ready for a judged run: no.
