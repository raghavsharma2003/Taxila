# Cold read: c6-maths-ch02-t02 (c6-ch02-t02), round d41 S6

Script at e8a09a1b, staged to go live after a judged run. My walk (`/tmp/claude-0/s/046805458998/scratchpad/S6/reader-c6-ch02-t02/walk/`):
matrix 0, check 1. Gated: steering 16, `orderStays` and `partOnce`. Pending: 12, as in the author's walk. Rows are walk JSON
indices.

## Pass 6: sentences against the held screen

**A1. The arc cards say the arcs differ, but the board draws them alike.** `angle@1` draws every arc at one radius (26 when
there are two angles; see `angle()`).
- Steady 80, after "X": "K par chhota arc hai aur L par bada." It is said over K and L, both 70°, with identical arcs.
- `s3.c2`: `reask`, `hindi` ("bas arc alag hain") and `whyAlt` ("L ka arc bada hai").
- `rem1.then`: the prompt ("G par chhota arc hai, H par bahut bada"), `reask` and `whyAlt`.
- `e3.reask` ("Bade arc wala M") and `e3.hindi`.

`e3.prompt`'s "banao" is right. Fix: say every arc difference as a supposition ("Socho K par chhota arc banaya…").

**B1. Points are named as drawn when they are not.**
- "Upar wali arm par point B hai." (`s1.e1.ask`) is heard by all four children (steady 2, offtopic 2, stuck 6, steering 6),
  but only O and OA are drawn.
- "…A se aage, point D hai" (`e2.ask`, steady 10): neither A nor D is drawn.
- `steps[1].simpler`, "Dekho ek rassi kis point tak jaati hai" (stuck 20), is said over angle RTS, where R and S are not drawn.

Use "Socho, …", as the t01 reader did.

**B2. s1's pictures speak of size, in a skill about naming.** Every view is the tester, and every s1 caption says "kone se kam
khula" or "upar wali arm us kone ke andar hai". That is s2's idea, said before s2 teaches it, and it gives nothing to look at
for the vertex or the name. Reached at steering 14 (after "nahi" to ray OB), stuck 18 (the arms step), steady 18 (UVW) and
offtopic 26 (EDF/DEF). The `answerViewCaption`s already show the way ("dono arms wahin se nikalti hain"). I checked all 24
captions against their views: each is true (under 90° the arm is inside, 90° fits, 180° runs "aage seedh mein", 100° is outside).

C. The four answerViewCaptions that say "vertex O/B/E/V par": the tester view drops the vertex label (`board-first.js` 905),
so the letter is only on the left panel.

## Pass 1: words

**B3. "kona" is a third word for vertex, and also the tester's word.** It is said as the vertex in `worked.simpler` ("T kone
ka letter", offtopic 18, stuck 32), `c2.whyAlt` ("kona E par", stuck 48), `c3.whyAlt`, `rem0.simpler`, `rem0.then.whyAlt` and
`c1.hindi` ("shirsh, yaani kona"). `rem0.then.viewCaption` uses both meanings in one breath: "kone V par kitaab ke kone jaisa
halka kona". Use "vertex" (S3).

**B9. Ending wordings.**
- `teachback.simpler` "dono ghumaav milao": "milao" can be heard as "add", while s3 says "tulna" for compare.
- `teachback.did` cannot be said as it stands.
- `s3.c2.did` ("dhokha nahi khaaya") grades the child.

C. One name is used for different angles: "angle A/B" in s2 e1 and s3 e2, and "angle K" in s3 c2 and the teach-back. The
bridge's "angle P aur angle Q" comes right after the follow-up card's "Sui P, Sui Q" (offtopic 66-68).

## Pass 2: boards against cards

I solved every card. Every key holds, and every accept list holds only right answers.

**B6. `s3.c3` says its own key.** The prompt says "S ek quarter turn khula hai… Ab S kitne quarter turn khula hai?" and the key
is 1 (spec rule 9). Say S's opening without its count, for example "3 baje ki suiyon jitna".

C. The s1 own step names its own method ("R aur S ki jagah badlo, T beech mein rakho"). The s2 own step is the asked step again
(steady 56-58).

## Pass 3: boards under what is said after an answer

The closes, the told answers and the verdicts are all true of their held boards (steady 22, 60, 78; stuck 12, 38, 46; steering
54).

C. The s2 worked answer board says "2 baje/4 baje"; its posing board says "12 se 2/12 se 4".

## Pass 4: numbers

All correct: 7, 8, 60° and 120°, X > Y, N > M, G > H, K = L, J = K.

**B7. The teach-back is s2 e2's own fact.** "Aadha chakkar = 2 quarter turn" is the key of e2's card, is said in its close
(steady 48) and in `s3.c1.whyAlt`, and the teach-back's why says it again. The spec wants new numbers. Use other turns (for
example, 3 quarter turns against half a turn and one quarter turn more).

## Pass 5: remediations and reasons

**B4. s2 `rem0` hands c1 both its addends.** In the before-walk, steady 64-71, a child who misses at c1 with "3" reaches it.
The say gives the 4 ("poora gola… chaar quarter turn"). The follow-up card gives the 3 ("Sui P 12 se 3 quarter turn ghoomkar 9
par ruki"), which is c1's own 12-to-9. Back at c1, "7" is then a bare sum. Put the follow-up card on other numbers.

**B5. s3 `rem1` never says its result, and its card answers itself.**
- The say ends "…bada arc banao, aur arms dekho." The result, that the arms do not move, is only in `simpler`.
- `then.prompt` states "G ki arms H se zyada khuli hain" and then asks whether G is bigger.
- `then.hindi` ends "Toh G ka ghumaav H se bada hai, haan ya nahi?"

**B8.** `s2.c1.whyAlt` and `c2.whyAlt` share a frame: "raaste mein … ek baar poori ghadi bhi ghoomi" (the `--d35` F6 note).

Sound: s1 `rem0` hears BDC, TSR, L, EDF and OHM. s3 `rem0` hears 15 ÷ 5 and "bada". Both bridges' easier wordings open on a
present fact (R2); s2's second sentence comes close to the bridge itself (C). "Naam ko peechhe se padh kar dekho" is a real
new handle.

## New hunts

1. Help wordings: `rem1.then.hindi` gives the answer away (B5), and the arc forms are untrue (A1). `e1.ask.hindi` ("O se chal
   kar B ki taraf") is near the answer (C). The `viewCaption`s of s2 e3, c1 and its follow-up card are dead text, but true of
   the circle (M3).
2. Every asked step's `right` says its result. No close names a form the child did not say.
3. The changed told steps, asked steps and closes are each said once and in place. The worked close drops its reason after a
   detour (stuck 34, offtopic 20); that is the walk's.
4. `tests/r7-board-ref.test.mjs` passes 17/17 but reads only `data/lesson-scripts/`. I ran its loop on this staged file: 8
   boards, 0 misses, and no remediation has its own board (D12). The says speak over the held board: the s1 and s2 "Socho"
   forms fit there. s3 `rem1`'s "arms dekho" points at the card's arms, though the say is about a copy (B5).

## Checker

| mode | rc | rows |
|---|---|---|
| plain | 1 | 8 S quick-question rows (M1) |
| `--standard` | 0 | |
| `--d36` | 1 | 8 S (M1); T36 60/60 and 10 P notes, not counted |
| `--d32`, `--d33`, `--d34` | 0 | |
| `--d35` | 0 | 17 D notes (the undrawn letters of B1), 1 F6, 1 T |

## The author's rows to hear first

- **Steady 2:** 60 words, and the glosses are heard, but "point B hai" (B1).
- **Steady 12-22:** sound, and the detour through `rem0` returns. B1 at stuck 20 and "kone ka letter" (B3).
- **Steady 56-60:** sound; the own step repeats the asked step (C).
- **Steady 74-78:** sound.
- **Steady 84-88:** the teach-back is B7. The wrap is fine (R1).
- **Stuck 66-80:** sound. The race `sayAlt` ends "Jo bhi socha hai" (the walk's).
- **The "kitaab ke kone" captions:** all true of their views, but in s1 they say the wrong idea (B2) and clash with "kona"
  (B3).

**Steering 16: I agree it is the walk's, under M4/M2 kind (a).**
- Row 10 tells e1's key.
- Row 14 draws e1's tester with `e1.viewCaption`.
- Row 15 is "ek aur picture dikhao".
- Row 16 holds `s1:e2` (split tester). It says e1's caption again word for word (`repeatedAuthored`) and poses e2's card. e2's
  point is never said.

This is a picture asked again at a keyed card's check-in after its picture was used. `e1.ask` has no `pictureBoard`, and an
honest second drawing for "ray OB or BO" either writes B on the arm or shows nothing new. The author's four tries failed. The
caption at 16 happens to be true of e2's 65° view, and `rem0` at row 18 teaches the middle letter.

## For the walk order (R4)

- Stuck 76 and offtopic 64: the follow-up card's `sayAlt`, with the question unsaid.
- Offtopic 18 and 54, stuck 32: `ownStepWorkedHelp`.
- Stuck 34 and offtopic 20: the close's reason dropped after a detour.
- Steering 16.

## Fix first

1. A1: every arc difference said as a supposition (s3 c2, `rem1.then`, e3's help forms).
2. B2 with B1 and B3: s1's captions point at the vertex and both arms; undrawn points become "socho"; "vertex", not "kona".
3. B4 and B5: move `rem0`'s follow-up card off c1's numbers; `rem1` says its result and its card asks from the board. Then
   B6 and B7.

Ready for a judged run: no
