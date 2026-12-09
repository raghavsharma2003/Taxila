# Author report: c6-maths-ch02-t02 (c6-ch02-t02), round d41 S6

The script is `data/lesson-scripts-staged/c6-maths-ch02-t02.json` and the field list is `../changes/c6-ch02-t02.md`. Commit e8a09a1b holds the script and the changes. The before-walk and the seven before-checker outputs are in `/tmp/claude-0/s/046805458998/scratchpad/S6/before/c6-ch02-t02/`. The last walk is in `/tmp/claude-0/s/046805458998/scratchpad/S6/author-c6-ch02-t02/walk8/`.

## Checker (structure errors)
| mode | before | after |
|---|---|---|
| plain | 0 | 8 (M1 quick question rows) |
| --standard | 59 (Hindi forms 23, hooks 6, point+card 7, worked 6, captions 10, rem+card 3, joints 4) | **0** |
| --d36 | 1 (first turn 109 > 60) | 8 (M1; T36 60/60) |
| --standard --d32 | 54 | **0** |
| --standard --d33 | 61 | **0** |
| --standard --d34 | 65 | **0** |
| --standard --d35 | 85 (reask 22, undrawn values, first turn) | **0** |

`check.mjs --all` exits 0. The P and D notes that are left are card whys that name a vertex letter or a number the angle board does not write. One example is c1's "M". Each answer board has to be its own posing board (director10 cause 2), and a vertex label would show the key, so these notes stay.

## Names (S3)
The spoken names are English: angle, vertex, arm, ray. `s1.e1.point` glosses "vertex, yaani shirsh" and "arm, yaani bhuja". The chapter rule refuses "kon" anywhere in spoken text, so the gloss for angle cannot be given. It also refuses "nishaan", so "mark" is used instead. The `hindi` forms say bhuja and chauthai chakkar.

## Walk gate
| | before | after |
|---|---|---|
| rc lines | matrix 0, check 1 | matrix 0, check 1 |
| gated rows | 25 (16 predicates) | 2: steering 16, orderStays and partOnce |
| pending | 37 (pointNoFit 16, reaskNoForm 6, repeatedAuthored 6, twinsData 4, workedNoFit 3, 2 more) | 12 (pointNoFit 6, ownStepWorkedHelp 3, thenHelpOtherBoard 2, repeatedAuthored 1) |

**M2/M4 evidence (kind a), steering 16.** After the key at s1 e1 the steering child asks for a picture twice. At row 14 the tester view is drawn with its caption, which is right. At row 16 the walk says the same caption again over e2's board and goes on to e2's card. e2's point is never said. The two predicates are orderStays ("a visual request moved from e1 to e2") and partOnce ("the e2 card posed with its point never said"). angle@1 always has a second view, so this picture cannot be taken away without noView/PICTURE_NONE (M8).

What I tried:
1. No answerViewCaption on e1. Row 14 then says the why again, and pictureSame (gated) fires along with orderParts, partOnce and orderDisplaced at rows 16 and 18.
2. Add an answerViewCaption. The result is the two rows above.
3. A compare@1 `pictureBoard` on e1.ask. Nothing changed, and before the key it would show the answer, so I removed it.
4. A board on `pointAlt`. Nothing changed, and the checker wanted another caption, so I reverted it.

I judge both rows the walk's. They are the same kind as c6-ch02-t01's steering 14.

## Blind solve
The orchestrator runs the blind solve after the reads. I solved all 27 asked items myself: 8 explain asks, 8 checks, 4 follow-ups, 3 asked steps, 3 own steps and the teach-back. Every solution agrees with its key. The new keys are ray TR aur ray TS, 12 se 4 tak, QR, and barabar (teach-back).

## Tests (BRIEF-fixer's four)
All four pass, 58 of 58.

## Measures (teacher words per turn, signs counted)
| child | turns | mean | > 45 | > 60 | longest |
|---|---|---|---|---|---|
| steady | 57 → 45 | 42.0 → 44.3 | 31 → 23 | 9 → 6 | 88 → 73 |
| stuck | 34 → 42 | 37.9 → 37.0 | 11 → 10 | 4 → 3 | 92 → 74 |
| offtopic | 34 → 36 | 36.9 → 41.8 | 12 → 13 | 6 → 6 | 88 → 74 |
| steering | 27 → 32 | 38.6 → 37.8 | 10 → 11 | 3 → 2 | 92 → 74 |

Every turn now over 60 words is one of two kinds. One is a verdict plus a short reason plus the lead-in and the worked opening (64-74 words). The other is a verdict plus a reason plus a point and its card (61-65 words).

## Questions
None new. Steering 16 is M2/M4 kind (a) and is listed above for the orchestrator to decide.

## For the walk order (R4)
- A help turn ends "Ab tum batao" or "Jo bhi socha hai, woh bol do" without saying the question. Stuck 76 and offtopic 64 are s2's rem0 `sayAlt` at its follow-up card; offtopic 26 is a picture at c2.
- The own step gets the worked problem's `simpler` as help (ownStepWorkedHelp) at stuck 32 and offtopic 18 and 54. Both simplers are now true at the own step as well.
- After a remediation detour the worked close drops its reason (whyRepeated) at stuck 34 and offtopic 20.
- Steering 16, as above.

## Rows a cold reader should hear first
- Steady 2: the first turn (60 words, with the shirsh and bhuja glosses).
- Steady 12-22: s1's worked example, with the asked arms step, the own step and the detour through rem0.
- Steady 56-60: s2's worked example ("Ghante wali sui kahan zyada ghoomti hai").
- Steady 74-78: s3's worked example.
- Steady 84-88: the teach-back (J and K, barabar) and the wrap.
- Stuck 66-80: s2's e2 and e3, then rem0, then its sayAlt.
- The `viewCaption`s are all built on a "kitaab ke kone jaisa halka kona". Are they true over every tester view?
