# Fixer: c4-ch04-t02 (c4-maths-ch04-t02, staged), round d41 S4, first pass

On `reader-c4-ch04-t02.md` (script at 51eead0ca). Walk: `/tmp/claude-0/s/270297527662/scratchpad/d41/f-c4-ch04-t02/walk2/`; reader's drives
re-run, plus mine, in `…/f-c4-ch04-t02/drv/`.

| # | fixed | heard |
|---|---|---|
| A1 | s3 worked moved to the 4000-5000 line. Step asked without "is line"; both steps' `resultBoard` and the own step's `board` are the line (step 100, marks 4300, 4800) | steady 74-82 |
| A2 | s3 remediation has its own board (0-4000, middle 2000), its `say` on that line; the follow-up keeps 0-6000. | drive m3 46-50 |
| B1 | s2 e2 board: the four numbers with their "sau, dahaai". | steady 52 |
| B2 | Asked step's picture: another line, 0 to 50 in 10 jumps of 5. | drive steps |
| B3 | s2 c2 posed "Numbers ‖ Kram: bade se chhote". | steady 64 |
| B4 | "ank kamaaye" → "points jode"; "Bada khazana" → "Badi rakam"; "Bhara hua" → "motiyaan zyada". | drive hin |
| B5 | s3 e2 `targets` removed; `whyAlt` (both distances, no option named) with `whyAltAsHelp`. | drive m5 40 |
| B6 | s2 remediation: its own example (5710 / 5170) and board; `sayAlt` money ("sau ke note") instead of e2's line of children. | offtopic 66-70 |
| B7 | s1 own-step `simpler`: whole tens (648 vs 642); worked `simpler`: place by place from the left, true at the problem too. s3 worked `simpler` ends on 4800 → 5000 only. | offtopic 36, steady 80 |
| B8 | Hindi forms keep the card's options and nouns; s3 e1 keeps "0 ke baad". Invited words added to accept lists. | drive acc: all correct but "jis roz 3104 aaye" (the form now says "din") and "aathvan" (now truly wrong) |

Main's addition: every option card's wrong pick hears a verdict and her mistake. The cards with a remediation keep it. Cards without one take `whyAltAsHelp` with a reason naming no option (both s1 follow-ups, the s3 follow-up, the teach-back, s3 e2). Heard: drives m1 8, m2 6, m3 48. The false "pichhle sawaal par wapas" (w14t) is gone with B5.

C fixed: C2 (span labels "7 chhalaang", "2 chhalaang" under M13), C3 (wrap names ordering), C4 (s3 c1 `whyAlt`), C5 (`problemAlt` says 10 barabar chhalaang), C7 (`asideReturn[0]`). Left: C1 (S4-R7), C6 (not wrong).

Keys re-solved: s3 asked step 100, own step 2, answer 4800 (line 4000-5000); s2 follow-up 8053, 8305, 8350 over its new say; s3 follow-up "0 ke paas" over 0-6000. Unchanged otherwise.

Checks: plain, --standard, --d36/--d32/--d33/--d34/--d35 --standard: 0 errors; `--all` 0. `dry.sh`: matrix 0, check 0, gated 0 (pending: pointNoFit 9, thenHelpOtherBoard 4, ownStepWorkedHelp 1, returnColdAfterVerdict 1). Tests r8-script-cards-hear, r8-learning-d32-lists, r8-picture-turn, r7-board-ref: 58 pass, 0 fail. No M8a rows.

Second reader, hear first: steady 74-82 (s3 worked on the drawn line); drive m3 44-50 (s3 remediation and follow-up); offtopic 64-70 (s2 remediation); drive m5 38-42 (1800); steady 52 and 64 (B1, B3 boards); drive acc.
