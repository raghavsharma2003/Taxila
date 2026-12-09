# Cold read: c6-maths-ch02-t02 (c6-ch02-t02), round d41 S6

Script at e8a09a1b (staged, to go live after a judged run). My walk: `/tmp/claude-0/s/046805458998/scratchpad/S6/reader-c6-ch02-t02/walk/`:
matrix rc 0, check rc 1. Gated: steering 16 `orderStays`, `partOnce`. Pending 12 (pointNoFit 6, ownStepWorkedHelp 3,
thenHelpOtherBoard 2, repeatedAuthored 1). This matches the author's walk. Row numbers below are walk JSON indices.

## Pass 6: every sentence against the held screen

**A1. The arc-size cards say the arcs differ, but the board draws them all the same size.** `angle@1` draws every arc at one
radius (26 with two angles; `templates.js` `angle()`). Steady 80, after "X" at c1: "Angle K aur angle L ek doosre par rakhne
par bilkul milte hain. K par chhota arc hai aur L par bada." This is said over K 70° and L 70° with identical arcs. The same
untruth is in `s3.c2.reask` ("chhote aur bade arc ke saath"), `c2.hindi` ("bas arc alag hain") and `c2.whyAlt` ("L ka arc
bada hai"). `rem1.then.prompt` says "Angle G par chhota arc hai, H par bahut bada", and its `reask` and `whyAlt` repeat it.
`e3.reask` says "Bade arc wala M aur chhote arc wala N" and `e3.hindi` says "M par arc phaila hua". `e3.prompt` gets this
right ("banao"). Fix: give every arc difference as a supposition, in every form ("Socho K par chhota arc banaya aur L par
bada…").

**B1. Points are named as if they were on the board.** "Upar wali arm par point B hai." (`s1.e1.ask.prompt`): all four
children hear it (steady 2, offtopic 2, stuck 6, steering 6), and the board draws O and the label OA, with no B. "Upar wali arm
par, A se aage, point D hai." (`e2.ask.prompt`, steady 10): neither A nor D is drawn, though the point itself says "socho"
for A and C. `s1.workedExample.steps[1].simpler` is said over the angle RTS board, which has no R and no S (stuck 20, after
"mujhe nahi pata"): "Dekho ek rassi kis point tak jaati hai". The t01 reader's cure fits here too: "Socho, …".

**B2. s1's picture views talk about how wide the angle is, in a lesson part about naming it.** Every view is the tester. Each
s1 caption says the angle is "kone se kam khula", or that "upar wali arm us kone ke andar hai". That is s2's idea, said before
s2 teaches it, and it gives the child nothing to look at for the vertex or the name. Rows that reach it:
- steering 14, after "nahi" to ray OB: "Ab angle par kitaab ke kone jaisa ek halka kona rakha hai; upar wali arm us kone ke andar hai."
- stuck 18 (the arms step)
- steady 18 (UVW's arms)
- offtopic 26 (EDF/DEF)

The `answerViewCaption`s already show the way: "dono arms wahin se nikalti hain". Fix: each s1 caption should point at the
corner where both arms start and say nothing about more or less open.

All 24 captions are true of their tester views. I checked each angle against the tester: under 90 inside, 90 fits, 180 "aage
seedh mein", G 100 outside.

C. Four `answerViewCaption`s say "vertex O par / B par / E par / V par …" ("kone V par" for V). The tester view drops the
vertex label (`board-first.js` 905-906 keeps only `angles`), so the letter is only on the left panel.

C. `s2.workedExample.steps[0].told` says "12 par minute wali sui" (steady 56). The board's first arms lie flat, pointing right.
The labels "12 se 2" and "12 se 4" carry it.

## Pass 1: method and words

**B3. "kona" is a third word for vertex, and it is also the tester's word.** S3: "vertex", glossed once as "shirsh".
- `s1.workedExample.simpler`: "T kone ka letter hai… kone ka letter hamesha beech mein" (offtopic 18, stuck 32)
- `c2.whyAlt`: "yahan kona E par hai" (stuck 48)
- `c3.whyAlt`, `rem0.simpler`, `rem0.then.whyAlt`
- `c1.hindi`: "shirsh, yaani kona"

Every caption calls the tester "kitaab ke kone jaisa kona". `rem0.then.viewCaption` puts both senses in one sentence: "is
angle ke kone V par kitaab ke kone jaisa halka kona rakha hai". Fix: say "vertex" wherever the vertex is meant.

**B9. Ending wordings.**
- `teachback.simpler` says "dono ghumaav milao". s3 says "tulna" for compare, and "milao" here can be heard as "add".
- `teachback.did` ("aadhe chakkar aur quarter turn ko milakar arms se alag socha") does not say anything sayable.
- `s3.c2.did` ("arc ke size se dhokha nahi khaaya") grades the child ("Aaj tumne … dhokha nahi khaaya").

C. Names are reused for different angles: "angle A/B" in s2 e1 and again in s3 e2, and "angle K" in s3 c2 and again in the
teach-back. The s3 bridge's "jaise angle P aur angle Q" is said straight after the follow-up card's "Sui P … Sui Q" (offtopic
66-68).

## Pass 2: boards against cards

I solved every card. All the keys hold, and every accept list holds only right answers.

**B6. The key of `s3.c3` is in its prompt.** The prompt says "Angle S ek quarter turn khula hai… Ab angle S kitne quarter turn
khula hai?" and the key is 1, so the child can repeat the number she has just heard (spec rule 9). Fix: give S's opening
without its count, for example "3 baje ki suiyon jitna khula".

C. The s1 own step names the method: "R aur S ki jagah badlo, T beech mein rakho". The s2 own step ("2 baje ya 4 baje?") is the
asked step again, one turn later (steady 56-58).

## Pass 3: boards under the sentences said after an answer

Closes, told answers and verdicts are true of their held boards (steady 22, 60, 78; stuck 12, 38, 46; steering 54).

C. The s2 worked answer board names "2 baje" and "4 baje"; its posing board names "12 se 2" and "12 se 4".

## Pass 4: numbers

I recomputed every number and found none wrong: 4 + 3 = 7; 2 × 4 = 8; 2 o'clock is 60°, 4 o'clock 120°, 3 o'clock 90°,
6 o'clock 180°; X 180 > Y 90; N 85 > M 50; G 100 > H 45; K = L; J = K at 180.

**B7. The teach-back is s2 e2's own fact.** "Aadha chakkar = 2 quarter turn" is the key of the e2 card. It is said in e2's
close (steady 48) and in `s3.c1.whyAlt`, and the teach-back's why says it again. The spec asks for new numbers, never a
card's. Fix: compare other turns, for example 3 quarter turns against a half turn and one more quarter turn.

## Pass 5: remediations and reasons

**B4. s2 `rem0` gives c1 both of its addends.** A child who gets e3 right and then says "3" at c1 reaches `rem0` (the
before-walk, steady 64-71). The `say` gives 4 ("poora gola … chaar quarter turn"). The follow-up card gives the other 3
("Sui P 12 se 3 quarter turn ghoomkar 9 par ruki"), which is c1's own 12 to 9. Back at c1, "7" is a bare sum. Fix: put the
follow-up card on other numbers, not 12 to 9.

**B5. s3 `rem1` never says what the copy shows, and its follow-up card answers itself.**
- The `say` ends "…bada arc banao, aur arms dekho." The result (the arms did not move, so the angle is the same) is only in
  `simpler`.
- `then.prompt` states "G ki arms H se zyada khuli hain" and then asks "Kya angle G bada hai?".
- `then.hindi` ends "Toh G ka ghumaav H se bada hai, haan ya nahi?".

Fix: the say ends on what the eye finds, and the card asks from the board.

**B8.** `s2.c1.whyAlt` and `c2.whyAlt` share a frame: "raaste mein … ek baar poori ghadi bhi ghoomi" (`--d35` F6 note).

Checked and sound:
- s1 `rem0` is true for each wrong answer that reaches it: BDC, TSR, L, EDF, OHM.
- s3 `rem0` hears 15 ÷ 5 = 3 and "bada".
- Both bridges' easier wordings open on a present fact (R2). s2's second sentence comes close to restating the bridge (C).
- The new hint "Naam ko peechhe se padh kar dekho" (stuck 24, steering 30) is a real new handle.

## New hunts

1. Help wordings:
   - The `hindi` of `rem1.then` gives the answer away (B5).
   - The arc forms are untrue (A1).
   - `e1.ask.hindi` "O se chal kar B ki taraf" comes close to giving the answer (C).
   - The s2 e3, c1 and follow-up `viewCaption`s are dead text: a circle with no radius has no view, and the card's
     `pictureBoard` is used instead. All three are true of the held circle (M3).
   - The race `sayAlt` at stuck 76 and offtopic 64 does not carry the card's question. That belongs to the walk (below).
2. Whole answers and method words: every asked step's `right` says its result (TR/TS, "12 se 4 tak", QR). No close names a form
   the child did not say.
3. Changed sentences, heard in all four children: the told steps, asked steps and closes are each said once and in place. The
   worked close's reason drops after a detour (stuck 34, offtopic 20). That is the walk's.
4. `tests/r7-board-ref.test.mjs` passes 17/17, but it reads `data/lesson-scripts/` only, so it says nothing yet about this
   script. I ran its explain/remediation loop over the staged file: 8 boards, 0 misses, and no remediation has its own board
   (D12). Each remediation `say` therefore speaks over the held board:
   - s1 and s2: "Socho …" fits.
   - s2 `rem0` over c2's 90° angle (offtopic 60): "poora gola" is a supposition, which is fine.
   - s3 `rem1`: "arms dekho" points at the card's arms, though the say is about a copy (B5).

## Checker, seven modes

| mode | rc | rows |
|---|---|---|
| plain | 1 | 8 S quick-question rows (M1) |
| `--standard` | 0 | |
| `--d36` | 1 | 8 S (M1); T36 60/60 and 10 P notes, not counted |
| `--d32` | 0 | |
| `--d33` | 0 | |
| `--d34` | 0 | |
| `--d35` | 0 | 17 D, 1 F6, 1 T notes; the D rows are the undrawn letters of B1 |

## The author's rows a cold reader should hear first

- **Steady 2.** 60 words, and the glosses are heard. The hook is over a blank board, but its "point B hai" is B1.
- **Steady 12-22.** The asked arms step and the own step work, and the detour through `rem0` returns correctly. I hear B1
  (stuck 20) and "kone ka letter" (B3).
- **Steady 56-60.** Sound, though the own step repeats the asked step (C).
- **Steady 74-78.** Sound: QR, then PQR, with the trap kept.
- **Steady 84-88.** The teach-back is B7. The wrap is fine, and the ack forms meet R1.
- **Stuck 66-80.** e2 and e3 are fine. `rem0` is fine here. The race `sayAlt` ends on "Jo bhi socha hai" (the walk's).
- **The "kitaab ke kone" captions.** All are true of their views. In s1 they speak the wrong idea (B2), and "kona" clashes (B3).

**Steering 16 (orderStays, partOnce).** I agree it is the walk's, M4/M2 kind (a).
- Row 10 tells e1's key.
- Row 14 draws e1's tester and says `e1.viewCaption`.
- Row 15 is "ek aur picture dikhao".
- Row 16's held unit is `s1:e2` (split, tester). It says e1's caption again word for word (the pending `repeatedAuthored`)
  and poses e2's card, and e2's point is never said.

This is a picture asked again at a keyed card's check-in after its picture was used. No script field cures it at no cost.
`e1.ask` has no `pictureBoard`, and any honest second drawing for "ray OB or BO" either writes B on the arm or shows nothing
new. The author's four attempts each failed. The caption said at 16 happens to be true of e2's 65° view, and the
remediation at 18 teaches the middle letter.

## For the walk order (R4)

- Stuck 76 and offtopic 64: the `sayAlt` at the follow-up card, with the question unsaid.
- Offtopic 18, offtopic 54 and stuck 32: `ownStepWorkedHelp`.
- Stuck 34 and offtopic 20: the close's reason dropped after a detour.
- Steering 16 (above).

## Fix first

1. A1: every arc difference given as a supposition (s3 c2, `rem1.then`, the forms of e3).
2. B2 with B1 and B3: s1's captions point at the vertex and both arms; undrawn points become "socho"; "vertex", not "kona".
3. B4 and B5: s2 `rem0`'s follow-up card off c1's numbers; s3 `rem1` says its result and its card asks from the board. Then
   B6 and B7.

Ready for a judged run: no
