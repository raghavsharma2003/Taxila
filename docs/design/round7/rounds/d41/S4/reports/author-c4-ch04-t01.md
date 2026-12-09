# Author report: c4-ch04-t01 (c4-maths-ch04-t01, staged), round d41 S4

Before-walk: `/tmp/claude-0/s/270297527662/scratchpad/d41/before-c4-ch04-t01/`. Field-by-field changes:
`docs/design/round7/rounds/d41/S4/changes/c4-ch04-t01.md`.

## Checker (error lines)
| mode | before | after |
|---|---|---|
| plain | 2 (bridge recap hi+en) | 0 |
| --standard | 54 (hindi forms 27, hooks 8, worked 6, remediations 4, joints 4, first turns 3, bridge 2) | 0 |
| --d36 | 3 (bridge 2, first turn 104 > 60) | 0 (T36: start 6 + hook 10 + point 23 + card 16 = 55) |

`check.mjs --all` exits 0. Adding a `teachback` put the script under the v2.4 rules: about 160 more fields written
(second wordings 44, view captions 27, Hindi forms 27, re-asks 13, `did` 9, covered 3, seams and other joints, the ending).

## Walk gate (`dry.sh`)
matrix rc 0, check rc 1. The gated flags went from 43 (16 kinds) to 3. All three are judged the walk's (question 2):
- steering 14 `noPictureThenBoard`; steering 16 `jointRotation` (noPicture form 1 twice running);
- offtopic 24 `replyPointCardNext` (caption before the card).
Pending flags: pointNoFit 7→7, repeatedAuthored 15→8, reaskNoForm 10→2, thenHelpOtherBoard 2→3, returnColdAfterVerdict 1→2,
vpcWhole 1→0, ownStepWorkedHelp 1→0, workedNoFit 0→3 (each worked opening is problem + told step + own step in one turn).

## Measures (teacher turns: count, mean words, over 45, over 60, longest)
| child | before | after |
|---|---|---|
| steady | 58, 40.3, 22, 10, 77 | 52, 38.6, 20, 3, 72 |
| stuck | 34, 34.6, 9, 4, 82 | 43, 34.2, 9, 1, 67 |
| offtopic | 38, 36.4, 14, 4, 82 | 34, 33.5, 8, 1, 67 |
| steering | 29, 36.8, 9, 5, 81 | 30, 37.3, 10, 3, 69 |

## Blind solve
Blind solve: by the session after the last change. New keys to solve: worked steps are told, so there are none there. The
teach-back (4608) is new. s3's worked problem now holds a single told step.

## Read-through fixes beyond the checker
- Three help wordings named an accepted form, so each was the answer less one step (R3): s2 e1 `simpler` ("7 hazaar"),
  s2 rem[0].then `simpler` ("4 hazaar"), s2 c1 `simpler` ("5 dahai"). Each now points at the box's place name instead.
- The `backTo` form "…jo humne pehle chhoda tha" was not true on every path. It is now replaced.
- I tried shorter reasons for s2 e2, s3 e2 and s3 e3 and reverted them: Studio's W4 needs a reason to say the numbers its
  answer board draws.

## Questions for main
1. **Plain/--d36 against --standard on asked worked steps** (held by S4-R2 until main answers the session's Q1). What: an asked step (`steps[i].ask`), or the joints
   `afterKeyReturn`/`tiredBye`, makes `isD27` true. Plain and `--d36` mode then require a `quick` on every explain beat
   (check.mjs l.1176), but `--standard` (Learning 017 B.1) refuses a `quick` on a beat that fits. c4-maths-ch01-t02 passes
   only because it is in `STANDARD_STAGED`. Rows: all three skills' worked examples, and every explain beat.
   What I did: one told step of 10 words (A.4), no asked step, no `afterKeyReturn`/`tiredBye` (the walk's fallbacks are
   said).
   What I would do: once main adds the topic to `STANDARD_STAGED`, make each first step an asked step. Drafts are in my
   scratch builder history: s1 "kitne khaane?" with key 4; s2 "hazaar ki jagah wale 5 ki value?" with key 5000; s3 "sau ki
   jagah mein kya?" with key 0.
2. **Three gated rows judged the walk's.**
   - steering 14: after the e1 key's check-in and "nahi", a picture request with nothing to draw (compare@1 has no second
     view) gets the noPicture line, then the go-on line, then e2's point over e2's board in the same turn.
   - steering 16: the walk picks noPicture form 1 again while forms 2 and 3 are unused.
   - offtopic 24: after the aside reply, e3's point and its check-in, a "drawing" request is answered with e3's held-board
     `viewCaption` before the card. The predicate allows help, but not a caption. The caption is required (director23 C),
     so no script field cures it.

## For the walk order
"Ab tum batao." with the question unsaid after a help wording (steady 10, stuck 78). "Toh poora jawab:" after the worked
own step.

## Tests
No test names this script's words or counts. Two tests that read the staged folder fail on c4-maths-ch03-t01, another
author's script that is being upgraded now: r8-director27-043 "a staged script without the fields is a compile hole" and
r8-learning-director32 "021 rule 3 and 5". r8-d40-056a fails on a missing d39 drive fixture, which this round did not change.

## Rows a cold reader should hear first
- steady 4: first turn, 49 words.
- steady 28: s1 worked example: problem, told step and own step in one turn, 61 words.
- steady 80: verdict, why, beforeWorked line, problem, told step and own step, 72 words.
- stuck 52: s1 rem[0].sayAlt said again with the whole card.
- stuck 78: s2 rem[0].sayAlt ends "Ab tum batao.".
- stuck 36: s1 rem[1].sayAlt.
- steady 68: the s2 bridge, rewritten per R2.
