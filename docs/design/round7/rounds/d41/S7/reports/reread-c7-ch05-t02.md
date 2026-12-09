# Second read, d41 S7: c7-ch05-t02 (fixer commits 5e73e5df7, 2f20a6092)

**How to read the references.**
- Beats and checks use the walk's names (e1 and c1 are the first). Steps and remediations use their index.
- Walk: `/tmp/claude-0/s/312180774066/scratchpad/s7/rr-c7-ch05-t02/walk/` (matrix rc 0, check rc 1).
- Drives: `…/rr-c7-ch05-t02/drv{,2,3,4}/`, cited as `drive:row`. They heard every new picture, Hindi form, named wrong answer and remediation.

**Checks.**
- Gated rows: only steering 16 and 18, which are M4 (a) and unchanged.
- The member checker gives 0 in all seven modes. The real `--standard` gives 0, and `--all` exits 0.
- Every changed card was solved again, and all keys hold.
- The R1 goodbye forms are unchanged and fit.

## A
- **A1. s3 c2 `hindi`, at s3c1-hindi:50.**
  - The child asked "Hindi mein bolo" and heard: "…ek sire par 5 cm aur doosre sire par 4.6 cm hat kar hai. Dono kis taraf jaakar takrayengi?"
  - No side is named. She could only answer "4.6 wale sire ki taraf", which the accept list refuses. She said "pata nahi".
  - The form must name left and right with their numbers (R10).

## B
- **B1. s1 e1 `hindi`, at stuck 10 and steering 8.** It drops the 3 cm that the answer needs (R10). It also puts EF "2 cm aage" when EF is below. The form must say both gaps.
- **B2. s2 worked steps[0] `hindi`, at s2st0-hindi:26.** "saare nishaan…" drops the 12. A clock's minute ticks are marks too, so 6° becomes fair. The form must say 12.
- **B3. s1 and s2 remediation[0] `then.hindi`, at s1rem0-hindi:8 and s2rem0-hindi:34.** The forms say "ek/doosri jodi" and "pehli/doosri jagah", then ask "A ya B?", and never tie A and B to them. A child who answers "doosri" is refused. Each form must name A and B.
- **B4. Equal lines in two pictures.**
  - s1 c1 (offtopic 26): `lines@1` draws GH as long as EF, which leans to "sirf 4 cm".
  - s1 worked steps[0] (steady 18): it draws the 90 cm and 60 cm shelves the same length, which is untrue.
  - Neither may draw equal lengths. If no honest drawing avoids the key, list the card under M8.
- **B5. s2 remediation[0] `then.pictureBoard`, at s2rem0-pic:34.** B ("dono tirchhi") is drawn upright, with the right-angle mark. That is the look the misconception relies on.
- **B6. s3 c1 `pictureBoard`, at s3c0-pic:48.** It draws only the unturned tester that "fit nahi baithta", the trap half of the card, which leans to "nahi". The fit is drawn in remediation[0]'s then-picture instead. If the fit is the only honest picture, list the card under M8.
- **B7. s3 close, at steady 74.** "…toh m parallel nahi. Toh poora jawab: m, l ke parallel nahi hai…" says the conclusion twice. The why must end on its reason.
- **B8. s1 e1 `pointAlt`, said as the first help (offtopic 4, stuck 6, steering 6).** The ladder's "…dono beech ke faasle jodkar" gives the card's method. The next help, "dono doori jod lo", repeats it. The pointAlt should stay on what parallel is.
- **B9. s2 e1 `pointAlt`, then `simpler`, at stuck 62 then 64.**
  - The pointAlt already gives the neighbour as 90° ("utna hi bachta hai").
  - The simpler then asks her to work it out, which is the same idea again.
  - After a "nahi" at the point, the pointAlt gives the card away.
- **B10. Remediation `simpler`s that repeat.**
  - s1 remediation[0] repeats `then.simpler` (stuck 38, then 42).
  - s3 remediation[0] is its say's first sentence.
  - s3 remediation[1] is its say and sayAlt again.
  - Each needs another way in.

## C
- **Pictures that add little:**
  - s1 e3 (stuck 18): a two-column list, with "aage" left of "kinaare par".
  - s3 e3 (s3e2-pic:42): "2 cm | 2 cm" adds nothing; an M8 candidate.
  - s2 c2 plus (s2c1-pic:32): the given 90° adds nothing; an M8 candidate, since any drawing of the X shows the key.
  - s2 e3: labels 86° "?".
  - s3 worked steps[0]: draws m already "bani", with no P.
- **Names:** "tester" and "set-square" are both used in skill 3.
- **Sentences:**
  - s1 e3 point: "…do seedhi lines kahin nahi milti" is heard as a rule.
  - s2 own-step why: "ek hissa aur" leans on a step four turns back (s2ys-wrong:32).
  - s3 e3 point: lost "…pichhli ke parallel".
- **Hindi forms:**
  - s1 c2 drops "seedhi".
  - s2 c3 "tasveer… naap" drops the rectangle.
  - s3 e3 has "ek ke upar ek".

**Heard well:**
- The 3 cm and 6 cm wrong answers (s1e0-3cm-nahi:4, s1c1-6:16).
- asidePark[2].
- The count-on help (offtopic 54).
- The s3 e2 and s2 e2 testers, and the s1 remediation[1] bars.
- The two frames.

## The first reader's rows
| row | verdict | where |
|---|---|---|
| A1 | cured | steady 60; offtopic 76, 78 |
| A2 | cured (C above) | steady 14 |
| B1 | cured | steady 80 |
| B2 | cured | steady 66 |
| B3 | cured | steady 78 |
| B4 | cured by something worse (B7) | steady 74 |
| B5 | s2 e3 and s1 e3 cured; s1 e1 and s2 e1 cured by something worse (B8, B9) | offtopic 54, stuck 26, 6–8, 62–64 |
| B6 | cured | stuck 32 |
| B7 | s1 sayAlt and s2 remediation[1] cured; s1 remediation[0], s3 remediation[0] and [1] not (B10) | stuck 40, 42 |
| B8 | cured | offtopic 38 |

## Gated rows that are the walk's (M4)
Steering 16 (orderParts, partOnce) and 18 (orderDisplaced, knock-on). Unchanged since the author.

## For the walk order
- "Ab tum batao" with the question unsaid: stuck 26, s1c1-6:18, s3c1-hindi:52.
- thenHelpOtherBoard: stuck 40, 42.
- returnColdAfterVerdict: steering 44.
- The s2 own step's why is never said in its close (steady 52).

Ready for a judged run: no. A1 and B1–B10 stand.
