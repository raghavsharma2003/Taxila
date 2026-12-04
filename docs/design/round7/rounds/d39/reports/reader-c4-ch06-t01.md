# Cold read: c4-maths-ch06-t01 (staged, to go live), round d39

The script was read against my own offline walk (`--staged`, four children, scratch `r-c4-ch06-t01/dry`), the before-walk and the
order's rows. Row numbers are my walk's. The walk gate passes: check-run exits 0 and every gated predicate is 0. Pending (ungated):
pointNoFit 7, thenHelpOtherBoard 3, reasonTwiceAuthored 3, ownStepWorkedHelp 1.

## Pass 6: every sentence against the screen as held
I read each teacher row's `held.pages` against `pageParts`. Every point, card, close and remediation is said over the board it
names:
- e1's card switches to the 3-to-9 board at its first word.
- Each close is said over its answer board.
- Remediation `say`s go up on their own boards.
- Picture turns (stuck 18, offtopic 26, steering 14) show the second view in place of the card board (not split). Each caption
  names what is drawn.

Two screen facts I checked against the renderer:
- s2 e1's "0, 20, 40, 60, 80, 100" is exactly what the 0-to-100 stick writes. It labels every 20, so the line is true.
- The feeta (`fraction-line` den 10, to 2) writes only 0, 1 and 2, so "jahan metre ka number likha hai" is true.

No A in this pass.

- **C, s1 answer boards (e1, e2, c1, c3, own step, then-card).** The count of spaces sits on the END MARK: "6 khaane" is written on
  the 9 tick. This lesson's misconception is reading the end mark as the length, so the drawing invites exactly that reading.
  The template has marks only (≤ 3, no span label), so this is for Studio. The close does say "3 se 9 tak … 6 khaane".
- **C, s2 worked example, steady 60.** Step 1's `resultBoard` already shows "300 − 40 = 260 cm" while she confirms step 1. Step 2 is
  told, not asked, so nothing is given away, but step 1's board could carry only its own line.

## Pass 1: method and words
- **B, "tukda" now names four sizes.** It is the 10 cm piece of the feeta (e2 point, `mustSay`, rem[0]). It is also a 100 cm
  piece: e3 `viewCaption` "100 centimetre ka tukda", rem[1] `viewCaption` "chaar tukde 100-100", own step `simpler` "poore
  metre jitne tukde alag karo". It is also half a metre (c2 `pictureCaption` and `simpler`, "do barabar tukdon") and the cut
  "kata tukda". "Khaana" is now cleanly 1 cm (cured). But a child who learnt "tukda = 10 cm" at e2 hears "100 centimetre ka
  tukda" two parts later.
  Fix: keep "tukda" for the 10 cm feeta piece only. Say "poora metre" for the 100 cm runs (e.g. "260 mein se jitne poore metre
  nikalte hain, alag karo"). The cut piece and half a metre can stay, because neither is a feeta space.
- **C, s3 e3 `simpler` (changed).** "tumhara ek kadam bhi 5 centimetre se kai guna lamba hai" brings in the child's own stride.
  Everywhere else "kadam" is Papa's long stride (the hook's rule: never the child's). It is true, but it gives one word two
  meanings.

## Pass 2: boards against cards
I solved every card from its words and board. Every key is the one right answer, and every accept list is right, with one
exception:
- **B, s3 c3 (room), steady 92-94.** The card accepts "lagbhag 10 metre", and she then says: "Bilkul sahi: kamre mein Papa ke kuch
  hi lambe kadam aate hain, chhote kamre mein 3 se 6; jitne kadam, lagbhag utne metre." The accept list takes 2 to 12. The
  reason names 3 to 6 to a child who said 10. This is the same shape as the blocking steady 74 row: a reason must be true of
  every answer the card accepts. Director37's steady 94 said it too, unflagged.
  Fix, either way:
  - make the range sentence true of 10 ("chhote kamre mein 3 se 6, bade mein usse zyada"); or
  - make the key and accept list one range, and keep the value the checker wants.

## Pass 3: boards under every sentence
Verdicts, told answers and closes are said over the answer board or the held card board. All are true. The teach-back's told
answer (steady 98) is said over its 4 × 50 cm answer board.

## Pass 4: numbers and reasons
I recomputed every number: 9−3, 8−1, 4+8, 12−5, 9−5, 7 vs 6, 15−6, 100−70, 1 m + 4×10, 200+8, 300−40, 260 = 2 m 60, 6×100,
100÷2, 105 > 95 > 90, 402, 203, 7½ strides = 750 cm, 15 m ÷ 5 m = "teen guna", and 200 ÷ 50 = 4. All are right. Each named
wrong answer's reason fits it: "10 cm" at the grip, "8 cm" and "6 cm" at the own step, "1500 centimetre", "100 metre" and
"50 metre".

## Pass 5: help, remediation, joints
- **B, s1 e3 help after "8", steering 27-32.** She says the `whyAlt` ("pencil 4 se shuru hokar 8 khaane aage jaati hai"), then
  `ask.simpler` ("4 ke nishaan se … jab tak 8 khaane poore"), then `pointAlt` ("ginti 0 se nahi, 4 se shuru hoti hai"). That is the
  same idea three times, and none of it gives a new way in for a child who keeps saying the length as the mark.
  Fix: make the `pointAlt` (or `simpler`) the other handle. Give the from-0 case and shift it: "0 se rakhte toh 8 par khatam
  hoti; yahan shuru 4 aage hai, toh ant bhi 4 aage."
- **C, s1 rem[0] `say`.** It opens "Nishaan nahi, khaane gino." straight after "9 cm sahi nahi hai.", so she says "nahi" twice in
  a row. Open on what is true ("Khaane gino, nishaan nahi").
- **C, s1 rem[0] `simpler`, stuck 44.** "Aakhri nishaan mein se shuru ka nishaan ghatao. … cheez ke neeche" is said over the
  remediation's own bare 2-to-5 piece, where no thing is drawn (thenHelpOtherBoard). It is true in general, and the board comes
  back for the question.
- **C, offtopic 36 (own step, pending ownStepWorkedHelp).** The worked `simpler` ("Yahan na scale 0 se shuru hota hai, na tehni.")
  is followed by "Toh tehni kitni lambi hai?". The "Toh" follows nothing that leads to it. At offtopic 40 the bare "Toh tehni
  kitni lambi hai?" is a whole turn.
- Remediations against the answers routed to them: "1 metre 4 cm" and "26 metre" go to rem[0], "28 cm" goes to rem[1], and
  "kuch galat nahi" goes to s3 rem[0]. Each child hears their own mistake, and each then-card uses a new object. The joints read
  well before any part.

## New hunts
1. **Help wordings over their screens.** I checked every `hint`, `simpler`, `sayAlt`, `pointAlt`, `hindi`, `whyAlt`, `viewCaption`
   and `pictureCaption` against the board the walk can put under it. Each is true. The two findings are above: "tukda" and the e3
   ladder. The picture captions end before the walk's "Ab tum batao" (the walk's). The re-ask is one turn up, so a child can tell
   what is asked.
2. **Whole answers and method-word steps.**
   - s1's step accepts "tehni ka shuru" and its confirm says "12 mein se 5".
   - s2's step confirm now says "300 centimetre" (cured).
   - s3's whole answer "7 metre 50 centimetre lambi hai, yaani 750 centimetre" ties both forms aloud (steady 80).
   - The teach-back's told answer names "chaar ribbon".
3. **Changed sentences as heard.**
   - The Hindi form (steering 8) no longer repeats "gino".
   - `asideReturn[0]` "Jaisa kaha tha, ab cricket ki baat: …" (stuck 66, offtopic 8) now leads into the return.
   - The own-step prompts lost "Tumhari baari:" (steady 24, 60, 78).
   - helpSpent was not heard.
   - Two changed lines are worse or new faults. **B, hook (stuck, offtopic and steering 4):** "Cricket bat ke saath scale rakho,
     toh lambai dikh jaati hai." A 15 or 30 cm scale beside a bat does not show its length, and the next sentence measures a
     pencil, not the bat. Suggest something the scale can do, e.g. "Bat ka grip kitna lamba hai, scale saath rakh kar dekh sakte
     hain." That also ties to c3's grip.
   - **B, `wrap.ack[2]`, steady 100:** "Achha, sun liya; sach bataya, yeh achha kiya." The first wrap turn picks its ack by seed for
     any reply (state.js 2898), not only "mushkil": to "haan" it is untrue, and "yeh achha kiya" praises (spec: an ack neither
     grades nor praises).
   - **B, wrap (steady 100 then 102):** `wrap.covered` and `skills[2].covered` say "khud andaaza lagaya", which is what the child
     did (the spec forbids it). The next turn's `did` says "andaaza khud lagaya" again. `covered` should name the idea ("ungli aur
     lambe kadam se andaaza").
4. **Staged script to go live.**
   - `CI=1 … node --test tests/r7-board-ref.test.mjs` gives 17/17 pass. But it reads only `data/lesson-scripts/`, so it says
     nothing of this script.
   - I ran its two per-script loops on the staged file from scratch (`tools/boardref-staged.mjs`). SC2: all 4 remediation `say`s
     speak their boards. director5: 13 of 13 boards are preselected and taken, 0 misses. It will pass once the file is live.
   - Two `sayAlt`s do not "speak" their own boards by that predicate (s1 rem[0] seedhi, s2 rem[1] 203). The test does not check
     `sayAlt`. Both are true of their boards as heard.
   - Each remediation `say` speaks its drawing: 2-to-5 piece; 10 + 90; 4×100 + 2; finger / stride.
   - Checker: plain, `--standard` and `--d36` (staged prefix) and `--all` all exit 0.

## The order's rows
- **Section 1, steady 74 (s3 e2 `whyShort`):** cured. "har ungli lagbhag ek centimetre, toh ungliyon jitne centimetre" is true of
  10 to 25 (steady 74 now). The same fault stands in the sister card, s3 c3 (Pass 2).
- **Section 1, stuck 21-22 (e3's "8" sent to edge-start):** cured. `targets` is removed. "8" now gets the card's own `whyAlt` (stuck
  22, steering 28) and never the edge-start remediation on any child's path. The help after it repeats itself (Pass 5).
- **Section 2:**
  - "hazaar se bhi upar": cured.
  - "chhota khaana": cured for "khaana", but cured by something a little worse for "tukda" (Pass 1).
  - Hook: changed, still faulted (hunt 3).
  - Hindi form: cured.
  - asideReturn: cured.
  - "Tumhari baari:": cured.
  - helpSpent: cured.
  - 4.13 and 4.14 answer boards: left, as the order says (rule first).
- **Section 1a:** `asidePark[2]` is a kept form that is true ("maine yaad rakhi hai"): cured.

**Would anything else stop it going live?** No gate fails, and the live-only board-ref rules pass on the staged file. The one
thing I would not ship it with is the s3 c3 reason: it is the blocking row's own shape and a judge can count it.

## Fix first
1. The s3 c3 `why`: make it true of every accepted room length, 2 to 12.
2. The s1 hook: something a scale beside a bat can really show.
3. "tukda" for the 10 cm feeta piece only (the 100 cm wordings and the own-step `simpler`), plus the e3 help's third telling.

Ready for a judged run: **yes, after fix 1** (fixes 2 and 3 are B and do not block).
