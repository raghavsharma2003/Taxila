# Author report: c6-maths-ch02-t01 (c6-ch02-t01), round d41 S6

Script `data/lesson-scripts-staged/c6-maths-ch02-t01.json`; field list `../changes/c6-ch02-t01.md`. Before-walk and the
three before-checker outputs: `/tmp/claude-0/s/046805458998/scratchpad/S6/before/c6-ch02-t01/`; last walk:
`/tmp/claude-0/s/046805458998/scratchpad/S6/author-c6-ch02-t01/walk5/`. Commit e17e5219 (script and changes).

## Checker (errors)
| mode | before | after |
|---|---|---|
| plain | 2 (bridge recap ×2) | 8 (quick question ×8, Question 1) |
| --standard | 55: Hindi form 23, hook > 20 ×7, point+card ×4, first turn ×3, rem+card ×4, worked opening ×3, told steps ×3, sum handed ×2, bridge ×2, joints ×4 | **0** |
| --d36 | 3 (bridge ×2, T36 103 > 60) | 8 (quick question ×8; T36 60/60) |

`check.mjs --all` exits 0. A teach-back was needed (the walk's teach-back turn had none: readerAgrees, reaskSameAfterHelp),
and with it the v2.4 rules fire (about 150 errors first); all are met.

## Names (chapter 2's words for t02-t04)
Spoken Hindi: **bindu, rekhakhand, rekha, kiran, endpoint** (no "line", "point", "ray", "segment" in any `hi`; NCERT Hindi words, as
the live c6 lessons use parimap/bhuja). "sira" only for the end of a drawing. Keys moved to these words, English kept in `accept`.

## Walk gate
| | before | after |
|---|---|---|
| rc lines | matrix 0, check 1 | matrix 0, check 1 |
| gated rows | 28 (16 predicates) | 1: steering 14 noPictureThenBoard (Question 2) |
| pending | 37 (pointNoFit 19, repeatedAuthored 8, reaskNoForm 5, workedNoFit 3, 2 more) | 15 (pointNoFit 8, thenHelpOtherBoard 6, workedNoFit 1) |

## Blind solve
Blind solve: run by the orchestrator after the reads. My own solve of the 23 packet questions, both asked steps and the
teach-back agrees with every key.

## Measures (teacher words per turn, signs counted)
| child | turns | mean | > 45 | > 60 | longest |
|---|---|---|---|---|---|
| steady | 53 → 53 | 44.1 → 45.8 | 29 → 33 | 13 → 4 | 81 → 69 |
| stuck | 39 → 44 | 41.9 → 42.4 | 19 → 22 | 6 → 4 | 81 → 69 |
| offtopic | 34 → 35 | 38.7 → 38.3 | 16 → 15 | 4 → 2 | 86 → 70 |
| steering | 27 → 28 | 42.7 → 40.6 | 13 → 14 | 6 → 2 | 86 → 68 |

Turns over 60 now are verdict + whyShort + lead-in + worked opening (the 75 rule) and verdict + point + card in s2.

## Questions
1. **Plain and --d36 modes: "every explain beat has a quick question (dc-r8-director27)", 8 rows** (s1 e1-e3, s2 e1-e3,
   s3 e1-e2). It fires because the script now has asked worked steps and the D27 joints (`isD27`) and is not in
   `STANDARD_STAGED`; `--standard` refuses a quick question on a beat that fits (Learning 017 B.1). No script meets both.
   I would add the topic to `STANDARD_STAGED` (as for c6-maths-ch07-t03 on 2026-11-23), or have the d27 rule skip scripts held
   to --standard. Every staged script given asked steps will meet this.
2. **Steering 14, noPictureThenBoard (gated).** A second picture request at e1's check-in after its key; e1's compare@1
   boards have no second view, so help.js (054 A) says the no-picture line and goes on into e2, whose board comes up mid-turn.
   I tried a `pictureBoard` on e1.ask (room floor from above, corner marked): it is drawn, but the next "ek aur picture" then
   went on to e2's card without its point (walk3 steering 16/18: orderParts, partOnce, pictureDrawn, orderDisplaced). I left it
   out; I judge the go-on turn the walk's (keep the board up, or start e2 on the next turn).

## For the walk order (R4)
- A remediation's `sayAlt` said as help ends "Ab tum batao." with the question unsaid (stuck s1 rem0, offtopic s1 rem1).
- F lines: the asked steps' `whyAlt` is never said.

## Rows a cold reader should hear first
- steady: the first turn (hook + e1, 60 words), s1 worked (b)-(d), s2 e1→e2→e3 (verdict + point + card, 67-68 words),
  s3 worked opening (69), teach-back and wrap.
- stuck: s1 rem0's then-card missed three times; s2 e1 help (pointAlt, simpler) close to the answer.
- the key renames (c1 "dots wali"; Hindi names as keys).
