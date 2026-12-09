# Author report: c6-maths-ch08-t01 (round d41, S6)

Script: `data/lesson-scripts-staged/c6-maths-ch08-t01.json`. Field-by-field list: `../changes/c6-ch08-t01.md`.
Before-walk and checker outputs: `/tmp/claude-0/s/046805458998/scratchpad/S6/before/c6-ch08-t01/`; after:
`/tmp/claude-0/s/046805458998/scratchpad/S6/author-c6-ch08-t01/after/`.

## Checker (errors, before → after)
| mode | before | after |
|---|---|---|
| plain | 0 | 8 (all `e*.quick`, M1) |
| `--standard` | 54 (hooks 6, fit 7, worked 6, joints 4, answerViewCaption 4, rem fit 5, hindi 23) | **0** |
| `--d36` | 1 (first turn 96 > 60) | 8 (the M1 `quick` rows); T36 = 60 |
| `--d32` / `--d33` / `--d34` / `--d35` | 58 / 56 / 60 / 81 | **0 / 0 / 0 / 0** |

The v2.4 fields came in with a teach-back: without one the seam joints are refused, and the gated `missRemediationJoint` rows
need `beforeRemediation`. `--all` exits 0. No PICTURE_NONE entry is needed: `--d32` is 0 with every picture authored.

## Walk gate (dry.sh)
- Before: matrix rc 0, check rc **1**, with 28 gated rows: missRemediationJoint 9, vpcUnlisted 3, plainNoUnhelped 3, and 13 more.
- After: matrix rc 0, check rc **1**. The only gated rows left are steering 16 (orderParts, orderStays, partOnce) and
  steering 18 (orderDisplaced).
- Pending rows went from 42 to 12: pointNoFit 15 → 8, reaskNoForm 13 → 0, repeatedAuthored 9 → 0, thenHelpOtherBoard 1 → 4.

**M2 evidence for steering 16/18.** The child asks for a picture at e1's key check-in (row 14). The answer board's radii view
is drawn. She asks for a picture again (row 16), and the walk poses e2's card without e2's point. That is the M4 kind (a): a
picture asked again at a keyed card's check-in after its picture is used.
- Tried: an `answerViewCaption` on e1's card. This cured row 14 (pictureSame), and 16/18 stayed.
- Tried: a `pictureBoard` on e1's card instead. Row 14 drew it, and 16/18 stayed as before.
- No script field decides what follows a spent picture at a keyed check-in. The rows go under M2, and the orchestrator decides.

## Blind solve
Step 5 is the orchestrator's. I solved every card myself as I wrote it, and all 31 agree: 24 cards, 3 asked steps, 3 own
steps and the teach-back. The `--blind` packet has 24 questions and 3 worked examples. Every key and every card's numbers are
unchanged except the new teach-back (25 cm).

## Measures (teacher turns; whitespace words, signs counted)
| child | turns | mean | >45 | >60 | longest |
|---|---|---|---|---|---|
| steady | 52 → 44 | 42.7 → 43.2 | 26 → 24 | 12 → 5 | 75 → 65 |
| stuck | 44 → 41 | 37.6 → 38.1 | 12 → 12 | 5 → 2 | 80 → 62 |
| offtopic | 36 → 43 | 37.9 → 41.6 | 11 → 20 | 8 → 3 | 75 → 63 |
| steering | 26 → 26 | 41.0 → 33.9 | 9 → 8 | 8 → 1 | 79 → 62 |

## Tests (the four of BRIEF-fixer)
57 of 58 pass. The one failure is `r8-learning-d32-lists` "D32_READY and D32_PICTURES_READY hold the same nine topics": list
growth (M14), not this script.

## Questions
1. Asked steps' `wrongIfMis` is never read: `scriptStepAskItem` passes no named wrong answers. So a step's offered options
   ("andar", "bahar" at s3 step 0; "chord", "radius" at s1 step 0) are not decided by `classifyFast`. I kept the lists as
   data and did not write around this. Is it the walk's (listed below)?
2. The `answerViewCaption` on e1's card is not said at steering 14. The walk says board-first's line instead ("…ki rekha ab
   teen jagah kheenchi hai"), and "rekha" is not this script's word. Is that the walk's?

## For the walk order (R4)
- Steering 16/18: orderParts, orderStays, partOnce, orderDisplaced (M2, above).
- A help turn ending on "Ab tum batao" / "Jo bhi socha hai…" / "Apna jawab bolo…" with the question unsaid: stuck 26, 40, 66;
  offtopic 26, 56.
- pointNoFit: steady 32, 40; stuck 4; offtopic 36, 44; steering 4, 38, 48. An aside reply or start line comes before a point,
  and the point ends on a check-in.
- thenHelpOtherBoard: stuck 40, 42, 66; offtopic 56. The remediation wordings at follow-up cards are now true over those
  boards.

## Rows a cold reader should hear first (`after/m`)
1. The worked openings: steady 16, 46, 70; stuck 30-34; offtopic 60-64.
2. The remediations: steady 10, 50, 58; stuck 20, 36, 62; offtopic 12, 52, 68.
3. The bridges: steady 30, 64.
4. The teach-back and wrap: steady 78-84.
5. The pictures: stuck 18 (e3 picture), offtopic 26 (c1 picture), steering 14.
6. The hindi forms: steady 36, stuck 10, steering 8, offtopic 32.
