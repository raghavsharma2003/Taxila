# Cold read: c5-maths-ch13-t01 (c5-ch13-t01), d41 S5

Read cold, before the author's files: the staged script, my walk (`r-c5-ch13-t01/m`, status "check done", matrix rc 0, check rc 1),
the BEFORE walk, all seven checker modes, the grader probed on every card (`classifyFast`), and `tests/r7-board-ref.test.mjs`.

- **Checker:** --standard and --d32 to --d35 exit 0. Plain and --d36 fail only on the 7 "every explain beat has a quick question"
  rows (S5-4/M1).
- **Gate:** the five rows the author names (steady 10; steering 16 x3, 18).
- **Every cure offered below was tried on a scratch copy.** All seven modes still pass (plain and --d36: the same 7 quick rows only).
  The changed cards were probed again.

## Pass 6 (screen) and the A findings

**A1. s1 worked step 2 never says its result.**
- Walk: steady 20, stuck 32, steering 24, offtopic 20. After "48 rupaye" the child hears: "Haan, ₹48: 40 ke baad 8 aur judkar 48.
  Agle din 8 aur judte hain, toh ginti agle nishaan par jaati hai. Ab gullak ki ginti dekho. Kya kisi din gullak mein theek ₹50
  honge…"
- The own step turns on 48 and 56. The ₹56 is only a tick on the board (R10, `rj-r8-numbers-left-on-the-board-only`). It is said
  only in the help, after a miss.
- Fix: `steps[1].told` = "Agle din 8 aur judte hain, toh gullak mein ₹56 ho jaate hain."
- --d35 then asks for a board that draws 56. Add `steps[1].resultBoard` = number-line-scale 0–56, step 8, mark 56.

**A2. s2's own step asks with no numbers (R10).**
- The prompt is "Ab dono list aage badhao. Dono mein sabse pehle aane wala number kaunsa hai?"
- At offtopic 66 it comes right after the 6-and-14 follow-up card ("Theek hai, ab wapas usi sawaal par chalte hain. Ab dono list
  aage badhao…"). "Dono list" there are the wrong lists.
- The board at that moment is the frog's 0–48 ticks only.
- Fix: the prompt says "mendhak ki 6 wali aur tidde ki 8 wali list". The checker then wants the same numbers in `hindi`.

**A3. Right answers graded wrong (S5-5).**
- s1 e3: "girega" → incorrect; "haan, 100 par girega" → incorrect.
- s1 c2: "haan rehte hain" → incorrect.
- s2 c3: "18 aur 36" → incorrect. The card asks for any common multiple below 50.
- Fix: add these accept forms (and "100 par girega", "haan, rehte hain", "18, 36"). Probed again: all correct.
- No wrong answer grades right. No named wrong answer equals a key by value.

**A4. s2 rem0's follow-up card points at a chart and colours that are not drawn.**
- Offtopic 64: "Chart par 6 ke multiples ko laal aur 14 ke multiples ko hara rang diya. Pehla number kaunsa jis par dono rang hain?"
- Its reason (offtopic 66): "14 aur 28 par sirf hara hai; 42 par laal aur hara dono".
- The screen is a compare table: two titles, "Laal: 6 ke multiples" and "Hara: 14 ke multiples". There is no chart and nothing is
  coloured. `hindi` ("ghar … rang se bhare") has the same fault.
- Fix: speak the board's own lists. For example:
  - prompt: "6 ke multiples laal list mein, 14 ke hara list mein. Sabse pehla number kaunsa jo dono list mein aata hai?"
  - why: "14 aur 28 sirf hara list mein hain; 42 laal aur hara dono mein aata hai".
- Both fit the limits (tried).

**A5. Five pictures settle their card (M10: the card must not be solvable from the picture).**
- **s1 own step:** "6 din ₹48 | 7 din ₹56", caption "Yahan doosre din bhi hain…". These are the two amounts on either side of 50,
  which is the step's answer. They are not "other days".
  - Tried: equal-groups 5×8, "Yeh ek doosra din hai: … paanch din ke ₹40."
- **s1 c3:** "10 × 1 = 10 | 10 × 2 = ?". This is the card itself.
  - Tried: 7 × 1 = 7, 7 × 2 = 14, "Yeh ek doosra number hai, 7…".
- **s1 rem0.then:** "4 ki chhalaang: 4, 8, 12 | 2: ?". The card's own list is drawn without 2.
  - Tried: hop 0, 6, 12, "Yeh ek doosra mendhak hai, 6-6 wala…".
- **s2 c2:** 4-hops to 12. It shows 2 is not in 4's list, so the card is settled.
- **s2 rem1.then:** 6-hops to 12. It shows 3 is never landed on, so the card is settled.
- s2 c2 and s2 rem1.then need another pair, or main's PICTURE_NONE list (M10 c), one line each.

Other screens are true. Each `viewCaption` matches what is held. The s3 `answerViewCaption`s ("pattiyon") are true: compare@1 with
measures has a to-scale bar view.

## Pass 1 to 5: the B findings

- **B1 (Pass 1). The cricket hook leaves the frog unintroduced.**
  - Every child gets the cricket slot: steady 2, stuck 4, steering 4, offtopic 2.
  - They hear "…ball ki ginti 6-6 badhti hai. Dekho, mendhak 4, 8, 12 aur 16 par girta hai."
  - Fix: the point names its own frog ("Ek mendhak 0 se 4-4 koodta hai: dekho, woh 4, 8, 12 aur 16 par girta hai"). Mind T36,
    which is at 55 of 60.
- **B2. s3 e1's question is ambiguous.**
  - The point has just said "Abhi dono saath baji, aur 12 minute baad phir saath bajengi". The prompt then asks "…doosri baar kitne
    minute par saath bajengi?"
  - "Doosri baar" can mean the 12-minute meeting. "12" grades incorrect.
  - Tried: "12 minute ke baad yeh dono ghantiyan agli baar kitne minute par saath bajengi?", with `hindi` carrying 12.
- **B3. s1 rem1's say repeats the point it follows.**
  - Offtopic 10 to 12 and stuck 16 to 20. The point says "…Har baar ek aur chhalaang lag sakti hai, isliye multiples ki list kabhi
    khatam nahi hoti." The remediation after it says "Mendhak kisi bhi number par pahunche, woh ek aur chhalaang laga sakta hai.
    Isliye multiples ki list kabhi khatam nahi hoti."
  - That is the same handle again. Give the say a new handle, such as the 1000/1001 counting idea or "60, 65, … 100: woh kahin
    rukta nahi".
- **B4. s1 rem1.then says one clause in two running turns.**
  - Offtopic 14 to 16: "6 ki ginti 60 par nahi rukti" is in both the simpler and the why.
  - Fix: the why becomes "60 + 6 = 66, toh 6 ki list 60 ke aage bhi chalti hai".
- **B5. s2 e2's help never reaches the second common multiple.**
  - Steering 50 and 52, steady 46. Both helps prove again that 50 is the first. Neither leads to the second.
  - One wording should continue both lists past 50 ("10 ki 60, 70, 80…, 25 ki 75…") without saying 100.
- **B6. s2's own-step board takes the grasshopper's list off the screen.**
  - Steady 50 and offtopic 66 to 68. The board shows only the 6-ticks. `simpler` then says "Mendhak ki list ka har number tidde ki
    list mein dhoondho" over a list that is not drawn.
  - Fix: keep both lists in view, or say them (A2 covers this by ear).
- **B7. Two help wordings point at marks that are not drawn.**
  - s1 rem0.then.hindi: "kya kabhi 2 wala nishaan chhuega". The hop board labels only 0, 4 and 8.
  - s2 rem1.then.hindi: "3 wale nishaan par". That board is a table.
  - Fix: say "2 par pahunchega" and "3 par pahunchenge".
- **B8. s3's `hindi` forms use other names and stilted words.**
  - c3: "do ghante ek pal mile". "Ghante" is heard as hours in a minutes card, and the prompt says ghanti.
  - c1 says "deepak" where the prompt says light.
  - "Ek pal mile" and "agla mel" appear in c1, c2, c3 and rem0.then.
  - Fix: use the prompt's own names.
- **B9. Two remediations in different skills share a frame.**
  - s2 rem0.simpler: "Dono list saath likho aur pehle common number par ruk jao. Woh aksar guna se pehle…"
  - s3 rem0.say: "Dono ki list saath likho aur pehla common number milte hi ruko. Guna bhi common hai, par pehla common aksar usse
    pehle aata hai."
  - Fix: give s3 its own handle: two clocks, minute by minute.
- **B10. s3's own-step simpler is stale.**
  - It sends the child back to finding 20 ("Pehle dekho dono liston mein…"), but the prompt now gives the 20 days.
  - A child who says "20 June" gets no handle. Fix: "1 June ke 1 din baad 2 June hota hai…"
- **B11. Six pictures meet M10's rule that they don't settle the card, but not its letter.**
  - They draw the card's own numbers or what the board already shows, or their caption does not say "another":
    - s1 c1 (15 in fives);
    - s1 c2 (90 to 96, caption silent);
    - s1 rem1.then (6×9, 6×10: what the board already draws);
    - s2 c1 (the board's own 6 and 10);
    - s2 c3 (6×2, 9×1);
    - s2 rem0.then (the card's own lists).
  - Fix: another number with "Yeh ek doosra number hai…", or the PICTURE_NONE list.

**Checked and true (Pass 2 and Pass 4):**
- Every key, accept list and product (24/48, 30/60, 18/54, 42/84, 36/108, 30/90, 40/80).
- The times: 10:24, 11:36, 8:36, 11:36.
- 21 June against 11 July (1 June + 40 days).
- 28 as the common multiple of 4 and 14.
- Every short reason, against every answer its card accepts.

**C:**
- s1 c2's viewCaption "300 ke baad ke aage sawaal ka nishaan" is awkward.
- "Pehla common number" sits beside "common multiple".
- "Common factor" (s2 c2.whyAlt) is never taught.
- A double colon in "nahi rukti: 60 + 6".
- The --d35 "D"/"P" lines (a reason's numbers are not on an answer board identical to its posing board) are not a script cure: the
  checker refuses an answer board that differs from the posing board (tried).

## New hunts

1. **Help wordings:** B5 to B10 and A4, above.
2. **The told answer and the confirm:** the confirm of step 2 never says ₹56 (A1). Every told reason names what is asked.
3. **Changed sentences, heard with the turn before:** A1, A2, B1, B3 and B4. No changed sentence is said twice in one turn.
4. **The board-ref test (`tests/r7-board-ref.test.mjs`):** it passes 17/17, but it reads only `data/lesson-scripts/`.
   - I ran its two script loops on this script. The three remediation boards are spoken by their says (s1 rem1 and s3 rem0 have no
     board), and the director5 loop has 10 boards with no misses.
   - Each say speaks its drawing: 0, 6, 12; 4, 8, 12 / 6, 12; 2 / 28.

## The author's list and report

**(1) The gate's five rows.** I agree all five are the walk's (M4).
- **steady 10, keyWithWordingUnsaid:**
  - The walk spent `pointAlt` at "pata nahi" and told the answer after one miss.
  - Under ruling B, the only field cures are:
    - e2.simpler re-says a heard sentence (at least 80% of its words, in order). That is help that is the same thing again: cured by
      something worse.
    - `pointAlt` is removed. It is required.
- **steering 16/18, orderParts, partOnce, pictureDrawn and orderDisplaced:**
  - After the e1 picture, the request reply (`noPicture` and `afterKeyGoOn`) poses e2's card with its point unsaid.
  - The e1 picture stays held over "Iski aur koi drawing…".
  - No e1 or e2 field decides the order.

**(2) Question 1.** Drop `targets` and `wrongIfMis` from s3's own step, as s1's own step has none.
- Tried: all seven modes pass. "11 July" then goes to the model and is never graded right.
- The product-only mix-up is still routed by s3's c1 to c3.
- If a named wrong answer is wanted there, the step's own is "20 June" (counting 1 June as day one). Use a `wrongAnswers` entry
  with its reason. It is optional and untried.

**(2b) Question 2 (R1 "mushkil").** I agree: it is for the walk order.

**(3) The new pictureBoards.** I disagree with the report's "each draws another number … no PICTURE_NONE entry":
- Five settle their card (A5).
- Six fail M10's letter (B11).
- Fine: s1 e1, e2 and e3; s1 step 1 (named as another number); s2 e1 and e2; s2 steps; s3's five.

**Probes.** I confirm the author's three accept fixes and "303". I add A3's four.

## For the walk order

- R1: a reply that hears "mushkil" by name.
- Help turns that end "Ab tum batao…" with the question unsaid: stuck 34, offtopic 26, stuck 42.
- The stacked go-on joints at offtopic 36 ("Chalo, ab agli baat par chalte hain. Cricket ki baat bhi hogi…").

## Fix first

1. A1 and A2: say ₹56 at step 2, and the 6 and 8 at s2's own step.
2. A3: the four accept forms. A4: the chart that is not drawn.
3. A5: the five pictures that settle their card, then B1 and B2.

Ready for a judged run: no
