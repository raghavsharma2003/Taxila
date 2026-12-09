# Author report: c4-ch07-t01 (c4-maths-ch07-t01, staged), round d41 S4

Before-walk: `/tmp/claude-0/s/270297527662/scratchpad/d41/before-c4-ch07-t01/`; last walk `…/a-c4-ch07-t01/walk2/`.
Changes by field: `docs/design/round7/rounds/d41/S4/changes/c4-ch07-t01.md`. **The session should join the topic to
`STANDARD_STAGED`** (asked steps). It needs no `PICTURE_NONE` entry (every card has a picture; M8a list empty), so at ready it
may join `D32_READY` and `D32_PICTURES_READY` together (M14).

## Checker (error lines)
| mode | before | after |
|---|---|---|
| plain | 2 (rule 6: "teen" in s2 rem[1].simpler) | 9: director27 `quick` on every beat, only because the topic is not a member |
| --standard | 54 (Hindi forms 22, hooks/first turns 12, worked 9, joints 4, …) | 0 |
| --d36 / --d32 / --d33 / --d34 / --d35 (each --standard) | 1 + the above each (v2.3: the v2.4 rules not yet on) | 0 / 0 / 0 / 0 / 0 |

`check.mjs --all` exits 0. Tests naming the topic (`round3-fix`, `r7-learning-kit-gaps`): 82 pass.

## Walk gate (`dry.sh`)
matrix rc 0, **check rc 0**: gated rows 26 → 0 (before: missRemediationJoint 5, questionThreeRunning 5, firstTeachLong 4,
readerAgrees 2, orderStays 2, pictureCaption 2, replyPointCardNext 1, plainNoUnhelped 1, …). Pending: pointNoFit 17→6, reaskNoForm 13→0, repeatedAuthored 10→1,
returnColdAfterVerdict 2→2, thenHelpOtherBoard 1→7, ownStepWorkedHelp 0→1, reasonTwiceAuthored 0→1. No M4 rows.

## Measures (teacher turns: count, mean words, over 45, over 60, longest)
| child | before | after |
|---|---|---|
| steady | 53, 38.4, 16, 7, 79 | 43, 40.3, 18, 4, 72 |
| stuck | 34, 32.6, 8, 3, 83 | 39, 36.2, 11, 3, 65 |
| offtopic | 34, 33.0, 10, 3, 83 | 37, 35.6, 12, 2, 63 |
| steering | 28, 34.4, 7, 2, 83 | 27, 35.2, 5, 2, 64 |

## Accept lists (M16, M17, M18)
228 accept forms and 31 wrong forms added across 27 cards (every explain card, own step, check, then-card, the three asked
steps, the teach-back). G4 wall (scratch copy with the topic added to `STAGED`, M18): 0 right forms graded wrong, 0 wrong
forms graded right. Drive (`a-c4-ch07-t01/drv/all.json`, one lesson per form): 703 lessons; every right form (322 forms,
644 drives, plain and after "hindi mein bolo") read correct; 52 of 59 named wrong forms verdicted. The 7 unverdicted are at
the asked steps (below); their lists now keep only the forms the walk reads.

## Blind solve
Not run (the session runs it). New keys: the asked steps (s1 "13", s2 "hazaar se", s3 "hissa"), the teach-back (1757).
Changed posing: every numeric card now over a "?" slot board; card keys unchanged.

## Questions for main
None.

## For the walk order
- An asked step hears a wrong pick only through the prompt's options: `scriptStepAskItem` passes no `wrongIfMis`, so "tens",
  "dahai deti hai" (s2) and "poora gayab", "the whole" (s3) get a bare reask (drives s2st1-W2..W4, s3st1-W1..W4).
- "Ab tum batao, main sun rahi hoon." after a remediation's second wording, question unsaid (steady 14).
- "Toh poora jawab:" says 4363 after the reason said it (steady 43); ownStepWorkedHelp, thenHelpOtherBoard (pending).

## Rows a cold reader should hear first
steady 5 (first turn, 58 words); steady 32-43 and 55-59 (s1 and s2 worked: asked step, told step, own step over its slot
board); steady 47-53 (s2 e3 yes/no "Yes" → borrow remediation and back); stuck 22-33 (estimate "9500" → misalign
remediation, which speaks of 57, not of 9500); every picture caption (own numbers by place; s1 e1 is 3256 alone).
