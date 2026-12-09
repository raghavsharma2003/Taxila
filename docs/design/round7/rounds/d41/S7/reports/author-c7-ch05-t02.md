# Author report, d41 S7: c7-ch05-t02 (c7-maths-ch05-t02, staged)

Old → new by kind: `../changes/c7-ch05-t02.md`. Before-walk: `/tmp/claude-0/s/312180774066/scratchpad/s7/author-c7-ch05-t02/before/`; last walk `.../after6/`.

## Checker (target: STANDARD_STAGED member)
| mode | before (186ddcdd) | after |
|---|---|---|
| plain | 1 (bridge "humne") | member 0; real 9 |
| `--standard` | 56 (Hindi forms 24, fit 24: hooks 7, points 7, worked openings 6, remediations 4; joints 4; bridge, answerViewCaption, step simpler 3) | member 0; real 0 |
| `--d36` | 2 (bridge, first turn 140/60) | member 0 (first turn 59/60); real 9 |

- The real checker's 9 in plain and `--d36` are all `explain[].quick` on the nine beats, which membership removes (M2).
- `--all` exits 0. `check.mjs` is untouched.
- SK's rule 7 row (s1 remediation[0].then) is cured: the card now says 3 cm, 4 cm and 2 cm.
- The teach-back switches on the v2.4 rules, and all their fields are written.
- Worked examples have asked steps: "lambai ya beech ki doori?", "do paas wale nishaanon ke beech kitne degree?", "khiskaoge ya ghumaoge?". `afterKeyReturn` and `tiredBye` are added because the asked steps declare the D27 fields.
- `--d36` P lines left (reports, not errors): s1 c2 "5", s3 remediation[1].then "0.2". A compare answer board may not add a value (markGroundErrors), and its figure must be the posed one, so a numeric key cannot be drawn on it.

## Walk gate
- Before: 34 gated rows (missRemediationJoint, firstTeachLong, questionThreeRunning, plainNoUnhelped and others).
- After: matrix rc 0, check rc 1. Three rows are left, all on steering 16/18. See the question below.

## Blind solve
S7's solver does it. I solved every card I changed:
- s1: 5 cm, haan, 40 cm, B, doori naapkar.
- s1 worked example: doori, then haan.
- s2: haan, judi hui bhujayein, 4°.
- s2 worked example: 30°, then 120°.
- s2 c3: koi nahi.
- s3: nahi, 95°, 8 cm.
- s3 worked example: khiskayenge, then nahi.
- s3 remediation[0].then: nahi.
- teach-back: parallel.

## Measures (signs counted as words)
| child | mean | >45 | >60 | longest |
|---|---|---|---|---|
| steady | 45.6 → 47.6 | 36 → 26 | 15 → 8 | 101 → 73 |
| stuck | 37.4 → 40.6 | 15 → 14 | 3 → 3 | 107 → 72 |
| offtopic | 42.4 → 42.5 | 17 → 18 | 7 → 5 | 101 → 72 |
| steering | 42.6 → 39.6 | 14 → 11 | 6 → 3 | 106 → 73 |

Pending predicates went from 36 to 13:
- Before: pointNoFit 18, reaskNoForm 7, repeatedAuthored 7, and four others.
- After: pointNoFit 8, thenHelpOtherBoard 2, vpcWhole 2, returnColdAfterVerdict 1.

## Questions for main
1. **steering 16 orderParts, steering 16 partOnce, steering 18 orderDisplaced (gated): M4 kind (a).**
   - The predicates say: "the card of e2 before its point", "the e2 card posed with its point never said", and "e2 displaced at row 16 by a request reply (visual), not said here".
   - What happens:
     - Row 12: "drawing karke samjhao" after s1 e1's key. The card's `pictureBoard` is drawn (scale bars, its caption).
     - Row 14: "ek aur picture dikhao". The walk says `noPicture`, then `afterKeyGoOn`, then e2's card without e2's point. The point is then never said.
   - Why no script field cures it:
     - A card carries one `pictureBoard`, and it is already used at row 12.
     - The walk chooses to go on to the next card's question and drop its point. No field makes it say the point there.
     - Without the picture (the earlier walk), row 12 failed pictureSame instead.
   - I would list it under "Gated rows that are the walk's".
2. **stuck returnInsideWorked: gone, but worth naming.** An earlier walk had a parked aside returned inside s1's worked example. That was after the own step's miss went to the same-length remediation, and the walk returned the aside at that remediation's check-in. A changed help turn moved the stuck path, and the row went away. No script change was made for it.

## For the walk order (R4)
- thenHelpOtherBoard ×2.
- "Ab tum batao" endings after a sayAlt.
- A wrap reply that hears "mushkil" (R1).

## Hear first
1. s1 e1 is now drawn on `lines@1` parallel (AB, CD, 3 cm at two places). The card has its own compare board and a scale picture (steady 4–8, steering 12).
2. These cards are new or changed:
   - s2 e1 "baaki teeno angle bhi 90°?". Its answer board writes the straight 180°.
   - s2 e2: judi hui or saamne wali.
   - s2 c2: a {friend} claim, keyed nahi. This avoids three yes keys in a row.
   - s2 c3: koi nahi.
   - s3 e3: 5 lines, 8 cm.
   - s3's own step: 6 cm against 5.5 cm.
   - s3 remediation[0].then: "60°?".
   - teach-back: two perpendiculars to l.
3. Worked closes now say their reasons. s3's close was cut to fit with its next card (steady 70).
4. One name for one thing:
   - "samkon" is gone from speech; it is "right angle"/"90°".
   - "hissa" is used, never "tukda".
   - The joints no longer say "lines" (the twin of the terms' "rekha").
5. s2 remediation[0] now turns a book, not the set-square, so that s3's set-square remediation is not the same frame.
