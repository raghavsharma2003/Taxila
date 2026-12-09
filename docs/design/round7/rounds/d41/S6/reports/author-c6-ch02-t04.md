# Author report: c6-maths-ch02-t04 (c6-ch02-t04), round d41 S6

The script is `data/lesson-scripts-staged/c6-maths-ch02-t04.json` and the field list is `../changes/c6-ch02-t04.md`. The before-walk and the seven before-checker outputs are in `/tmp/claude-0/s/046805458998/scratchpad/S6/before/c6-ch02-t04/`. The last walk is `/tmp/claude-0/s/046805458998/scratchpad/S6/author-c6-ch02-t04/walk3/`.

## Checker (structure rows)
| mode | before | after |
|---|---|---|
| plain | 2 (bridge "Ab tak") | 9 (M1 quick-question rows only) |
| --d36 | 3 (first turn 98 > 60) | 9 (M1); T36 59/60 |
| --standard | 52 (Hindi forms 23, hooks 6, point+card 5, worked 6, rem+card 3, captions 3, joints 4, bridge 2) | **0** |
| --standard --d32 | 50 | **0** |
| --standard --d33 | 54 | **0** |
| --standard --d34 | 55 | **0** |
| --standard --d35 | 82 (no reask 24, undrawn values 25) | **0** |

The before counts are low because the script was v2.3 with no teach-back, so the v2.4 rules were not yet checked. `check.mjs --all` exits 0. The P and D notes left are reasons that state 360 or 180 over a board that does not write them.

## Walk gate
- **Rc lines:** matrix 0 before and after; check 1 before and after.
- **Gated rows:** 36 before. After, 2: steering 16 `orderStays` and `partOnce`.
- **Pending:** 43 before (twinsData 14, pointNoFit 9, repeatedAuthored 9). After, 13 (pointNoFit 6, thenHelpOtherBoard 3, ownStepWorkedHelp 2, returnColdAfterVerdict 1, repeatedAuthored 1).

**M2 evidence for steering 16:** this is the same kind as c6-ch02-t02's steering 16. The child asks for a picture again after the key at e1. The walk then says e1's tester caption over e2's board and poses e2's card, and e2's point is never said. I tried adding an `answerViewCaption` on e1. That cured `pictureSame` at steering 14, but 16 stayed. angle@1 always has a second view, so the picture cannot be removed without a PICTURE_NONE entry, which M8 forbids. I judge the row the walk's.

## Blind solve (step 5 is the orchestrator's)
I solved all 29 asked items myself: 9 explain asks, 7 checks, 5 follow-ups, 4 asked steps, 3 own steps, and the teach-back. Every key agrees.
- **New keys:** right angle (s1 step), 60° (s1 rem0 then), 130° and 310° (s2 steps), haan (s2 rem0 then), acute (s3 step), reflex (teach-back).
- **By-eye cards (M15):** none. Every asking says its numbers. The shape@1 cards (s1 e3, c1, c2 and the rem0 then) are answered by reasoning, not read off the figure.

## Accept lists, G4 and tests
- `classifyFast` sweep: 28 cards, 315 replies. No wrong reply grades correct. The model gets "yeh acute hai", "40° acute hai", "theek hai" (s2 c2) and "theek keh raha hai".
- G4 wall: 0 breaches.
- BRIEF-fixer's four tests: 57 of 58 pass. The failure is `r8-learning-d32-lists` (M14), which is not caused by this script.
- `r7-games-kon`, `r7-learning-kit-gaps` and `r8-approval-lane` name this topic: 46 of 46 pass.

## Measures (teacher words per turn, signs counted)
| child | turns | mean | > 45 | > 60 | longest |
|---|---|---|---|---|---|
| steady | 54 → 43 | 41.8 → 43.4 | 23 → 22 | 10 → 7 | 84 → 70 |
| stuck | 44 → 41 | 37.7 → 38.1 | 13 → 14 | 4 → 3 | 90 → 70 |
| offtopic | 44 → 35 | 38.5 → 42.1 | 13 → 15 | 7 → 5 | 84 → 69 |
| steering | 26 → 34 | 35.6 → 40.8 | 7 → 14 | 2 → 4 | 88 → 69 |

## Questions
1. S3 wants the English names glossed once with the Hindi book's word. The chapter rule ("one word per idea: kon") refuses "nyun kon", "adhik kon" and "prativarti kon" anywhere in spoken text. So only "samkon" and "rjukon", which are single words, are glossed; acute, obtuse and reflex are not. Should those three be glossed some other way, or left unglossed?
2. Steering 16 (above): I ask the orchestrator to list it under M2.

## For the walk order (R4)
- The own step gets the worked `simpler` as help: stuck 38, offtopic 18.
- A `sayAlt` given as help at a then-card ends "Jo bhi socha hai / Apna jawab bolo" with the question unsaid: stuck 64, offtopic 44, steering 60.
- A help turn ends "Ab tum batao": stuck 26.
- At steering 16, e1's caption ("40° wale…") is said while e2's 90°/130° board is held.

## Rows a cold reader should hear first
- **Steady 2:** the first turn, 59 words, with the samkon gloss.
- **Steady 14-20:** s1's worked example, with the asked right-angle step.
- **Steady 38-44:** s2's worked example (its result boards are named "AOC 180°" and "BOC 130°"), then the close.
- **Steady 68-76:** s3's worked example, the detour through rem1 (the 12-to-7 then-card on a "?" reflex board), and back.
- **Steady 80-84:** the teach-back (4 o'clock, large angle) and the wrap.
- **Stuck 18-22 and 58-66:** the new then-cards (triangle 60°, blade haan) and their help.
- **The pictures of another case:**
  - reflex pairs: 110/250, 140/220, 160/200, 155/205, 105/255, 75/285;
  - crossings: 20/160, 50/130, 70/110, 25/25;
  - shapes: triangle, pentagon, frame.

  Is each caption true, and does none give its card's key by analogy?
