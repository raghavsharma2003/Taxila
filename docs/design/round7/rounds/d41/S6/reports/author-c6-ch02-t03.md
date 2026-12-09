# Author report: c6-maths-ch02-t03 (c6-ch02-t03), round d41 S6

Script `data/lesson-scripts-staged/c6-maths-ch02-t03.json`; field list `../changes/c6-ch02-t03.md`. Before-walk and the
seven before-checker outputs: `/tmp/claude-0/s/046805458998/scratchpad/S6/before/c6-ch02-t03/`. Last walk:
`/tmp/claude-0/s/046805458998/scratchpad/S6/author-c6-ch02-t03/walk3/`.

## Checker (structure rows)
| mode | before | after |
|---|---|---|
| plain | 1 (glossary "(°)") | 8 (the M1 quick-question rows only) |
| --d36 | 2 + 1 T36 (first turn 113) | 8 (M1); T36 59/60 |
| --standard | 85 (Hindi forms 23, reask 0, hooks 6, point+card 5, worked 6, rem+card 5, captions 7, joints 4) | **0** |
| --standard --d32 | 84 | **0** |
| --standard --d33 | 87 | **0** |
| --standard --d34 | 91 | **0** |
| --standard --d35 | 133 (no reask 24, undrawn values 3) | **0** |

`check.mjs --all` exits 0. D notes left: card whys that name a vertex letter or a number the angle board does not write
(as in c6-ch02-t02; an answer board is its own posing board).

## Walk gate
| | before | after (walk3) |
|---|---|---|
| rc lines | matrix 0, check 1 | matrix 0, **check 0** |
| gated rows | 27 (13 predicates) | **0** |
| pending | 36 (pointNoFit 14, repeatedAuthored 11, reaskNoForm 10, 1 more) | 16 (pointNoFit 7, thenHelpOtherBoard 5, returnColdAfterVerdict 3, ownStepWorkedHelp 1) |

## Blind solve
Step 5 is the orchestrator's. I solved all 28 asked items (8 asks, 7 checks, 6 follow-ups, 3 asked steps, 3 own steps,
teach-back); each agrees with its key. New keys: daayein wala (s1 step), 30° and 60° (s2 clock example), H (s3 step), nahi
(s1 rem2 follow-up, s3 c2 reworded), 65° (teach-back). By-eye card (M15): `s2.c2` only, drawn fact angle@1 35°, one angle
("board wale angle"); give the solver that parameter.

## Tests (BRIEF-fixer's four)
57 of 58 pass. The failure is `r8-learning-d32-lists` (list growth, M14), not this script. Also ran
`r8-learning-director20` (pins this file's `skills[2].checks[1]`): its one failure, "W1: a term is glossed once per script",
edits c6-ch02-t01 only and is not caused by this script.

## Measures (teacher words per turn)
| child | turns | mean | > 45 | > 60 | longest |
|---|---|---|---|---|---|
| steady | 53 → 43 | 44.0 → 43.5 | 28 → 23 | 11 → 6 | 98 → 69 |
| stuck | 36 → 41 | 37.8 → 39.3 | 11 → 14 | 6 → 3 | 104 → 69 |
| offtopic | 34 → 34 | 40.4 → 40.8 | 14 → 17 | 5 → 4 | 98 → 70 |
| steering | 28 → 28 | 39.0 → 38.8 | 10 → 11 | 4 → 2 | 104 → 69 |

## Questions
1. `s1.c3` asks which part of the protractor belongs on V (key "centre mark"), and the only remediation for its
   misconception (vertex-off) teaches exactly that. Its `say` no longer names the term, but its follow-up card does. The
   wording is "Neel ne G par centre mark ki jagah protractor ka kinaara rakha". So the child returns to c3 having heard the
   key. Is that the B4 fault (a remediation hands its card the answer)? The option I tried was a choice card (133° or 125°),
   and the checker refuses it ("prompt prints its key"). A yes/no card would copy ladder item i10.
2. `s2`'s worked example is now the clock (360 ÷ 12), not the kit's scale reading. The kit's example stays in `s1`, and
   s2 e2/e3 and the cards practise the scales.

## For the walk order (R4)
- A `sayAlt` used as help at a follow-up card ends "Ab tum batao" with the question unsaid: steady 8, stuck 50.
- At stuck 38, the own step's third help is the worked problem's `simpler` (ownStepWorkedHelp).
- A point said alone after an aside ends on a check-in (pointNoFit): steady 36 and 42.

## Rows a cold reader should hear first
- Steady 2: the first turn (59 words by the checker's count, with the chaanda gloss).
- Steady 22-26: s1's worked example (JKL), which asks about scales before s2 teaches them.
- Steady 48-54: s2's clock example (the `resultBoard`, then its own board "12 se 2").
- Steady 68-72: s3's worked example. The protractor placement is not told before "G ko kis point se jodoge".
- Steady 76-84: the teach-back (left arm, 65 or 115) and the wrap.
- Stuck 66-72: s2 rem0 and its new ruler `sayAlt`.
- The pictureBoards of "another case" (crossings 40/140, 70/110, 45/135; a 40° angle): is each caption true, and does none
  show its card's key?
