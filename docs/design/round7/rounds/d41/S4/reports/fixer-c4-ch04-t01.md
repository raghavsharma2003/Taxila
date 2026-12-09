# Fixer report: c4-ch04-t01 (c4-maths-ch04-t01, staged), round d41 S4

From `reader-c4-ch04-t01.md`, rulings S4-R3, S4-R4, M2, M4 and M7. My walk:
`/tmp/claude-0/s/270297527662/scratchpad/d41/f-c4-ch04-t01/walk2/`. Rows below are that walk's.

| # | Status | What changed (walk row where it is heard) |
|---|---|---|
| A1 | fixed (S4-R3, M7) | The card's number is now on its own board only, and the prompt points at it.<br>s1 c3: "Board ke scoreboard par jo number hai, {friend} ne use eight thousand six hundred forty padha" (steady 42).<br>s2 c3: "…board wale number mein 5 ki value 5 hai" (steady 66).<br>s3 c3: "Board wale number ke expanded form mein 6 ka hissa…: 600 ya 60?" (steady 102).<br>The board gate (W4) takes an unspoken number only when the kit holds it, so I changed three numbers to kit numbers (R7): 2614→8614, 7520→3500, 5608→7608. Each card's why, whyAlt, help and caption were re-solved for the new number.<br>s3 c3 `did`: "expanded form mein 6 ka hissa pehchana" (it no longer grades with "sahi").<br>Left: s3 e3 still says "8070". A board of its own for the ask would move the point's unit board. |
| B1 | fixed | "7000 ke baad 80 likh diya" in s3 e2 point, pointAlt, why and board, and "8000 ke baad 60" in c2 prompt, board, why, whyAlt and did (steady 74, 104). In rem[1].sayAlt: "2000 ke baad 30 likh do". No lakh is heard now. |
| B2 | fixed | The three helps now count places from the right ("Daayen se gino: ikai, dahai, sau…"). The checker requires a help to be a statement, so none ends on a question. |
| B3 | fixed | The remediation says no longer point at absent drawings: "Socho, …block…", "Socho, abacus…", and "4 jagah" in place of "4 khaane" (stuck 50, 74). |
| B4 | left | The checker refuses `mark.add` on compare answer boards ("a mark is derived from the key only"). An answer board must pose its own board, and a W4 rule ties it to the why. Where a place-value mark exists, it is used: s2 c3 and s3 c3. Question 1. |
| B5 | fixed | "sixteen/seventeen jaise shabd" and "sixty/seventy jaise" replace "teen/ty wala" in r1 say, simpler and sayAlt, c1 whyAlt and e3 whyAlt (steady 36). |
| B6 | fixed | "chaar ank wala number" in s1 r0, s3 e2, s3 r0, s3 r1 and c2 simpler. The false rule in r0.sayAlt is rewritten. |
| B7 | fixed | "Sau wala 0 hata do toh 390" in the point and why, and the board title "Sau ka 0 hata do" (steady 70). |
| B8 | partly | The why now leads with the 2s, and the 5s are kept as "waise hi…". The W4 rule requires the why to name the numbers on the answer board (steady 54). |
| B9 | fixed | s3 e1, c1 and rem[0].then helps now point at the places that were not said; they no longer dictate digits. |
| B10 | fixed | s3's worked example now has its own asked step ("sau ki jagah mein kya?"), its own step and its own close: "Sau ka 0 chhoda toh 642 bachta…" (steady 98).<br>The s2 close now says its reason (steady 62). |
| B11 | fixed | s2 e3 now asks "5000, 100, 90 aur 8 jodkar kaunsa number?" (key 5198, re-solved). 90 is used because 70 is the s2 own step's key. |
| B12 | fixed | The bridge is a fact: "Har ank apni jagah se pehchana jaata hai…". Its easier wording is new (steady 42). |

**C fixed:** the s2 c2 board's "1000-1000"; `wrap.covered` now states ideas; the s3 e3 help text.<br>**C left:** the s1 c1, c2 and rem[1] board titles (W5 refuses words the card never says); 0/zero/shunya; the hazaar note.

**Asked steps (M2):**
- s1: "kitne khaane?", key 4.
- s2: "value ke liye kya dekhoge?", key "jagah". The worked problem must speak 3476 (rule 7, D10), so a value step would be heard in the problem. The ticket's number went from 5739 to 3476, a kit number, and the own step is now 7 → 70.
- s3: "sau ki jagah mein kya?", key 0.

Each asked step carries reask, hindi, did, right, a help, and noView. `afterKeyReturn` and `tiredBye` are added.

**Pictures (S4-R4):** added to s1 e1, e2, e3; s2 e1, e2, e3, c1, c3, rem[0].then; s3 e1, e2, e3, c3. Steering 14 now draws its picture.

**Keys re-solved:** 8614 → No, 3500 → No, 7608 → 600, 5198, 3476 (steps: jagah, 70), and the three step keys.

**Checks:**
- Checker exits 0 in plain, `--standard` and `--d36`; `--all` exits 0.
- dry.sh: matrix rc 0, check rc 1. Gated rows: offtopic 24 and steering 16 (orderParts, partOnce, pictureDrawn), plus steering 18 (orderDisplaced, caused by row 16).
- The four tests: 58 pass, 0 fail.

## Gated rows that are the walk's (M4)
- **steering 16:** a second picture request goes on to e2's card with its point unsaid (orderParts, partOnce, pictureDrawn); steering 18 orderDisplaced follows from it. The reader tried the script fields and none cured it.
- **offtopic 24 `replyPointCardNext`, kind (b), may be the predicate's:** the caption is said before the card after a picture is asked at a point's check-in.

## Questions for main
1. B4: should compare answer boards be allowed `mark.add` of the key? (check.mjs l.3195)
2. No honest picture exists for these cards, because every drawing writes the key or the digits of the answer:
   - s1: c1, c2, c3, rem[0].then, rem[1].then;
   - s2: c2, rem[1].then;
   - s3: c1, c2, rem[0].then, rem[1].then;
   - the teach-back.

## Rows for a second reader
steady 34 and 62 (the asked worked steps), steady 42 (s1 c3), steady 66 (s2 c3), steady 102 (s3 c3), steady 74 (s3 e2 point), steady 98 (s3 worked close), stuck 74 (s2 remediation).
