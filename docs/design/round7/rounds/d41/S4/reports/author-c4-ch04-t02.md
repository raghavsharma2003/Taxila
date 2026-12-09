# Author report: c4-ch04-t02 (c4-maths-ch04-t02, staged), round d41 S4

Before-walk: `/tmp/claude-0/s/270297527662/scratchpad/d41/before-c4-ch04-t02/`; last walk:
`/tmp/claude-0/s/270297527662/scratchpad/d41/a-c4-ch04-t02/walk3/`. Field by field: `docs/design/round7/rounds/d41/S4/changes/c4-ch04-t02.md`.
The topic is not in `STANDARD_STAGED` yet: **the session should join it** (all lists of M9).

## Checker (error lines)
| mode | before | after |
|---|---|---|
| plain | 2 (glossary symbols) | 8: director27 `quick` on every beat, only because the topic is not a member |
| --standard | 51 (Hindi forms 23, hooks 8, worked 6, first turns 6, joints 4, …) | 0 |
| --d36 --standard | 52 (+ first turn 104 > 60) | 0 (T36: start 5 + hook 15 + point 25 + card 14 = 59) |
| --d32 / --d33 / --d34 / --d35 --standard | (with a stub teach-back) 141 / 138 / 140 / 162 | 0 / 0 / 0 / 0 |

`check.mjs --all` exits 0. No `PICTURE_NONE` line is needed: every card has a picture (M8a list empty).

## Walk gate (`dry.sh`)
matrix rc 0, **check rc 0**: gated rows 28 → 0 (before: missRemediationJoint 8, questionThreeRunning 6, firstTeachLong 4,
readerAgrees 2, requestAnswered 2, shortAsk 2, replyPointCardNext 1, returnBeforeWayBack 1, bridgeGiveUpGoesOn 1,
reaskSameAfterHelp 1). Pending: pointNoFit 12→7, reaskNoForm 13→0, repeatedAuthored 6→0, thenHelpOtherBoard 1→7,
ownStepWorkedHelp 0→2, returnColdAfterVerdict 1→1. An earlier walk had offtopic 26 pictureSame (an explain card's picture was
its beat's board, on screen in the turn before); s1 explain cards now take their own digits by place.

## Measures (teacher turns: count, mean words, over 45, over 60, longest)
| child | before | after |
|---|---|---|
| steady | 51, 40.2, 20, 10, 83 | 46, 41.2, 21, 6, 67 |
| stuck | 40, 32.0, 8, 3, 88 | 40, 36.8, 14, 3, 65 |
| offtopic | 36, 37.4, 11, 6, 88 | 42, 37.6, 13, 2, 65 |
| steering | 26, 32.6, 4, 4, 87 | 27, 38.8, 10, 3, 65 |

## Blind solve
Not run by the author (the session runs it). New or changed keys to solve: s1 e1 ("doosre", beads 987 / 1012), e2 ("Mohan",
7268 / 7531), e3 ("Neeli", 6158 / 6183); the three asked steps (s1 "baayein wala", s2 "sau", s3 "100"); s3's own step now
posed without "har 100" in the problem; the teach-back ("doosri", 6703 / 6730). Other keys unchanged.

## What changed beyond the checker
- s1's hooks now set up the first point's own pair (999 and 1000) instead of a crowd pair the lesson never settles.
- s1's asked step tests the kit's right-to-left belief ("baayein wala ya daayen wala?", wrong "daayen wala" routes to that remediation).
- Help: s1 e1 `simpler` was "Pehle ank gino" (a count the card refuses, R3; and the walk's requestAnswered); s2 e1 `simpler`
  ended on ordering digits. Both end on the card's own task now. Bridges say the idea as a present fact (R2).
- Answer boards are the posing boards (+ the original side mark); reasons name only drawn numbers, so place digits are said in
  words ("sau mein 4310 aage"). The posing boards of s1 c2 and both follow-ups lost units ("1998 rupaye" → "1998"): the
  to-scale bar view drew the key. S4-R5 holds (no `mark.add`).

## Questions for main
1. Pictures of s1's explain cards and of s1's asked step draw the card's OWN numbers split by place (no key, no order); S4-R6
   speaks of another number. The beat's board was refused by the walk (pictureSame). If main wants other numbers only, the
   fixer swaps three pictures. What I would do: keep them.

## For the walk order
"Ab tum batao, main sun rahi hoon." after a picture caption with the question unsaid (stuck 18); "Toh poora jawab:" (steady 32,
62, 82); a second own-step help in the worked example's wording (steady 80, ownStepWorkedHelp); a follow-up's help in its
remediation's second wording (steady 10, stuck 26, thenHelpOtherBoard).

## Tests
No test names this script's words or counts. r8-director27-043 "Brain 043" and r8-learning-director32 "021 rule 3 and 5" fail
on c4-maths-ch03-t01 (another author's script), as before this change.

## Rows a cold reader should hear first
steady 4 (first turn, 59 words); steady 22-32 (s1 worked: asked step, told step, own step, its remediation); stuck 44 (both
steps told after a give-up); steady 74-82 (s3 worked); steady 6-12 (the big-digits remediation and its follow-up's help);
steady 42 and 66 (bridges); steady 86-90 (teach-back and wrap).
