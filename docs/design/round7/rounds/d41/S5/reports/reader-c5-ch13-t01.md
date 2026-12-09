# Cold read: c5-maths-ch13-t01 (c5-ch13-t01), d41 S5

What I read cold: the staged script, my walk (`r-c5-ch13-t01/m`; status "check done", matrix rc 0, check rc 1), the BEFORE walk,
the seven checker modes, `classifyFast` on every card, and the board-ref test.

- **Checker:** --standard and --d32 to --d35 exit 0. Plain and --d36 fail only on the 7 quick-question rows (S5-4/M1).
- **Gate:** the author's five rows.
- **Every cure below was tried on a scratch copy:** all seven modes still pass, and the changed cards were probed again.

## Pass 6 (screen) and the A findings

**A1. s1 worked step 2 never says ₹56.**
- Steady 20, stuck 32, steering 24, offtopic 20 hear: "Haan, ₹48: … Agle din 8 aur judte hain, toh ginti agle nishaan par jaati
  hai. Ab gullak ki ginti dekho. Kya … ₹50 …?"
- The own step turns on 48 and 56. 56 is only a tick on the board (R10, `rj-r8-numbers-left-on-the-board-only`).
- Fix: `steps[1].told` "Agle din 8 aur judte hain, toh gullak mein ₹56 ho jaate hain."
- --d35 then needs `steps[1].resultBoard`: number-line-scale 0–56, step 8, mark 56.

**A2. s2's own step asks with no numbers (R10).**
- "Ab dono list aage badhao…" comes at offtopic 66 straight after the 6-and-14 follow-up card, so "dono list" are the wrong lists.
- The board shows only the frog's 6-ticks.
- Fix: say "mendhak ki 6 wali aur tidde ki 8 wali list" in the prompt and in `hindi`.

**A3. Right answers graded wrong (S5-5).**
- s1 e3: "girega" and "haan, 100 par girega".
- s1 c2: "haan rehte hain".
- s2 c3: "18 aur 36".
- Fix: add these accept forms. Probed again: all correct.
- No wrong answer grades right, and no named wrong answer equals a key.

**A4. s2 rem0.then points at a chart and colours that are not drawn.**
- Offtopic 64: "Chart par 6 ke multiples ko laal aur 14 ke multiples ko hara rang diya…". Offtopic 66: "…42 par laal aur hara dono".
- The screen is a compare table titled "Laal: 6 ke multiples" and "Hara: 14 ke multiples". `hindi` ("ghar … rang se bhare") has the
  same fault.
- Tried:
  - prompt: "6 ke multiples laal list mein, 14 ke hara list mein. Sabse pehla number kaunsa jo dono list mein aata hai?"
  - why: "14 aur 28 sirf hara list mein hain; 42 laal aur hara dono mein aata hai".

**A5. Five pictures settle their card (M10).**
- **s1 own step:** "6 din ₹48 | 7 din ₹56", captioned "doosre din bhi". That is the answer's own pair.
  - Tried: 5×8 groups, "Yeh ek doosra din hai: … ₹40".
- **s1 c3:** "10 × 1 = 10 | 10 × 2 = ?". That is the card itself.
  - Tried: 7 × 1 and 7 × 2, "Yeh ek doosra number hai, 7…".
- **s1 rem0.then:** "4, 8, 12 | 2: ?".
  - Tried: hop 0, 6, 12, "Yeh ek doosra mendhak hai…".
- **s2 c2:** 4-hops to 12 show that 2 is absent.
- **s2 rem1.then:** 6-hops show that 3 is absent.
- s2 c2 and s2 rem1.then need another pair, or main's PICTURE_NONE line.

Every `viewCaption` is true of what is held. The s3 "pattiyon" captions are true: compare@1 with measures has a bar view.

## Pass 1 to 5: the B findings

- **B1. The cricket hook leaves the frog unintroduced.** All four children get it (row 2 or 4): "…6-6 badhti hai. Dekho, mendhak 4,
  8, 12 aur 16 par girta hai."
  - Fix: the point names its own frog. Mind T36 (55 of 60).
- **B2. s3 e1's "doosri baar" can mean the 12-minute meeting.** The point has just said "12 minute baad phir saath bajengi", and
  "12" grades incorrect.
  - Tried: "12 minute ke baad … agli baar kitne minute par…", with `hindi` carrying 12.
- **B3. s1 rem1.say repeats the point it follows** (offtopic 10 to 12, stuck 16 to 20): "…ek aur chhalaang laga sakta hai. Isliye
  multiples ki list kabhi khatam nahi hoti."
  - Fix: give it a new handle, such as 1000 then 1001, or 60, 65 … 100.
- **B4. s1 rem1.then says "6 ki ginti 60 par nahi rukti" in two running turns** (offtopic 14 to 16).
  - Fix: reword the why.
- **B5. s2 e2's helps never reach the second common multiple** (steering 50 and 52, steady 46). Both prove 50 again.
  - Fix: one wording continues both lists past 50 without saying 100.
- **B6. s2's own-step board drops the grasshopper's list** (steady 50, offtopic 68). `simpler` then says "…tidde ki list mein
  dhoondho" over a list that is not drawn.
- **B7. Two help wordings point at marks that are not drawn.**
  - s1 rem0.then.hindi: "2 wala nishaan". The board labels only 0, 4 and 8.
  - s2 rem1.then.hindi: "3 wale nishaan". That board is a table.
- **B8. s3's `hindi` forms use other names.**
  - c3: "do ghante ek pal mile". "Ghante" is heard as hours, and the prompt says ghanti.
  - c1 says "deepak" where the prompt says light.
  - "Agla mel" appears in c1, c2, c3 and rem0.then.
- **B9. Two remediations in different skills share a frame.** s2 rem0.simpler and s3 rem0.say both say "Dono (ki) list saath likho
  aur pehla common number … ruk(o)… guna … pehle".
- **B10. s3's own-step simpler is stale.** It still sends the child to find 20, which the prompt now gives. A child who says "20
  June" gets no handle on counting from 1 June.
- **B11. Six pictures don't settle their card but fail M10's letter.** They draw the card's own numbers or the board again, with no
  "another":
  - s1 c1;
  - s1 c2 (caption silent);
  - s1 rem1.then;
  - s2 c1;
  - s2 c3;
  - s2 rem0.then.

**Checked and true (Pass 2 and 4):**
- Every key and accept list.
- The products 24/48, 30/60, 18/54, 42/84, 36/108, 30/90 and 40/80.
- The times 10:24, 11:36 and 8:36.
- 21 June against 11 July.
- Each short reason against every accepted answer.

**C:**
- s1 c2's viewCaption "300 ke baad ke aage…" is awkward.
- "Pehla common number" sits beside "common multiple".
- "Common factor" is never taught.
- The --d35 D/P lines are not a script cure: the checker refuses an answer board that differs from its posing board (tried).

## New hunts

1. **Help wordings:** A4 and B5 to B10.
2. **Told answers:** step 2's confirm never says ₹56 (A1).
3. **Changed sentences:** A1, A2, B1, B3 and B4.
4. **The board-ref test:** it passes 17/17 but reads only `data/lesson-scripts/`.
   - Its two loops, run on this script: the three remediation boards are spoken by their says, and the director5 loop has 10 boards
     with no misses.
   - Each say speaks its drawing.

## The author's list and report

**(1) The gate's five rows.** I agree all five are the walk's (M4).
- **steady 10, keyWithWordingUnsaid:**
  - The walk spent `pointAlt` at "pata nahi" and told the answer after one miss.
  - The only field cures are e2.simpler re-saying a heard sentence (cured by something worse) or dropping the required `pointAlt`.
- **steering 16/18, orderParts, partOnce, pictureDrawn and orderDisplaced:**
  - The request reply poses e2's card with its point unsaid.
  - The e1 picture stays held over "Iski aur koi drawing…".
  - No field of e1 or e2 decides the order.

**(2) Question 1.** Drop `targets` and `wrongIfMis` from s3's own step, as s1's own step has none.
- Tried: seven modes pass. "11 July" goes to the model and is never graded right. c1 to c3 still route product-only.
- An optional named wrong answer there is "20 June", in a `wrongAnswers` entry. Untried.

**Question 2.** I agree: it is the walk's.

**(3) The pictures.** I disagree with "each draws another number … no PICTURE_NONE entry".
- Five settle their card (A5), and six fail M10's letter (B11).
- Fine: the s1 and s2 explain pictures, s1 step 1, the s2 steps, and s3's five.

**Probes.** I confirm the author's three fixes and add A3's four.

## For the walk order

- R1: the reply to "mushkil".
- Help that ends "Ab tum batao…" with the question unsaid: stuck 34, offtopic 26, stuck 42.
- Stacked go-on joints at offtopic 36.

## Fix first

1. A1 and A2: say ₹56 at step 2, and the 6 and 8 at s2's own step.
2. A3 and A4: the accept forms, and the chart that is not drawn.
3. A5: the five pictures that settle their card, then B1 and B2.

Ready for a judged run: no
