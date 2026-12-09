# Author report: c4-maths-ch03-t02 (round d41, S4)

Script `data/lesson-scripts-staged/c4-maths-ch03-t02.json`, from v2.3 at 186ddcdd to the v2.4 fields (S4-R1), worked
examples under S4-R2. Every change, old → new: `changes/c4-ch03-t02.md`. Before-walk:
`/tmp/claude-0/s/270297527662/scratchpad/d41/before-c4-ch03-t02/`; last walk: `.../a-c4-ch03-t02/w4/`.

## Checker (error lines)
| mode | before | after |
|---|---|---|
| plain | 4 (bridge recap "Ab tak"/"So far", ×4) | 0 |
| `--standard` | 49 (hooks over 20 words ×6, 3 sentences ×2; first turn and e2 fit ×4; worked opening and told steps ×6; no `hindi` ×24; joints stepMiss, startAnyway, afterPark, afterWorked ×4; bridge ×4) | 0 |
| `--d36` | 5 (bridge ×4; first teaching turn 104 > 60) | 0 (T36: 5 + 18 + 22 + 14 = 59) |

`check.mjs --all` exits 0.

## Walk gate (dry.sh)
Both rc lines 0 for the matrix; check rc 1. Gated hits: before 35 (missRemediationJoint 11, questionThreeRunning 8,
firstTeachLong 4, plainNoUnhelped 2, readerAgrees 2, one each of questionFiveTimes, questionFifthOnHerOwn,
teachingParts, pictureCaption, endsOnQuestion, reaskSameAfterHelp, replyPointCardNext, keyCheckinBareCard). After: 2, both
on one row, judged the walk's (Questions for main). Pending (ungated): before 45, after 18 (pointNoFit 10,
thenHelpOtherBoard 5, ownStepWorkedHelp 2, repeatedAuthored 1).

## Blind solve
By the session after the last change.

## Measures (Asha's words per turn, signs counted; turns, mean, over 45, over 60, longest)
| child | before | after |
|---|---|---|
| steady | 49, 39.8, 17, 8, 81 | 49, 40.3, 20, 4, 72 |
| stuck | 36, 36.5, 11, 5, 85 | 34, 34.1, 9, 2, 71 |
| offtopic | 44, 38.1, 13, 4, 85 | 38, 37.4, 16, 2, 71 |
| steering | 32, 39.5, 11, 5, 85 | 35, 37.4, 13, 3, 71 |

The turns over 60 are the worked turns: verdict, reason, lead-in, problem, told step and own step together. R10 (the
numbers win) and LESSONS (turn lengths of verdict, lead-in and problem are the walk's) keep them.

## What changed, in short
- Added: teach-back (81, 72, 63, 54 → 45, new numbers) with three leadIn forms; wrap (covered, goodbye, ask, ack by R1,
  didFrames); `covered` per skill; 16 joint kinds (afterKeyReturn and tiredBye left out: they switch on director27 in
  plain mode); for every card `reask`, `hindi`, `whyShort`, `whyAlt`, `did` and a help `simpler` said as a statement;
  `pointAlt` and `viewCaption` on every beat; `sayAlt` on every remediation; `pictureBoard` with caption on the seven
  explain cards (no template here has a second view).
- Rewritten: hooks (one sentence, ≤ 20 words, each with its "same amount each time"); s1 e1 point and card (first
  turn 59); s1 e2, s2 e1 to e3 points (one name: kadam, dugna); s3 e1 and e2 cards; the three worked examples (problem as
  a statement, one told step, the rule moved into the own step); both bridges (R2); s2 remediation[1]'s say (it took
  s1's six-word frame); card reasons that missed their answer board's numbers.
- Board (R5): the s2 worked board drew the rule "aadha" before it was told. It now draws "Agla number: ?".

## Questions for main
1. **Steering row 16, `noPictureThenBoard` and `pictureDrawn` (gated).** The child gets a picture after e1's key (the
   new `pictureBoard`, row 14), then asks "ek aur picture dikhao". The walk says the noPicture form, "Chalo, ab agli
   baat par chalte hain", then e2's point, and puts e2's board up at the point (char 78), not at the card. No script
   field moves that page. Without e1's picture the same request hits pictureCaption and noPictureThenBoard at row 14 (the
   first walk of this round). I would list it for the walk order: in a no-picture turn that goes on to the next point,
   the next point's board goes up at the point.
2. Plain mode vs `--standard` on asked worked steps: done under S4-R2 (Q1 in QUESTIONS.md).

## For the walk order (R4)
- Stuck row 16: the picture turn ends "Ab tum batao, main sun rahi hoon." with the question unsaid.
- `ownStepWorkedHelp` (offtopic 34): the worked example's simpler said as help at the own step.

## Tests
I ran the 28 test files that read `data/lesson-scripts-staged` (four at a time). Two failures, neither from this script:
- `tests/r8-director27-043.test.mjs` "a staged script without the fields is a compile hole": it reads **c4-maths-ch03-t01**
  (expects a stepMiss hole that its upgrade fills).
- `tests/r8-d40-056a.test.mjs`: the fixture `docs/design/round7/rounds/d39/drives/c4-ch01-t02-third-2.json` is missing.

No test pins this script's old words or counts.

## Rows a cold reader should hear first
The steady child's first turn and the s1 worked turn (told step, then the own step); the s2 worked turn (aadha, told);
s3 e2 (point and the short card "Isi mahine 12 tareekh Tuesday hai…"); the s2 remediation[1] heard after e2's "18"
(it teaches growing steps, 1, 3, 7, 13, to a child who added 2 to a doubling list); the teach-back and the wrap.
