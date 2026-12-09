# Fixer: c4-ch04-t02 (c4-maths-ch04-t02, staged), round d41 S4, first pass

On `reader-c4-ch04-t02.md` (script at 51eead0ca). Walk: `/tmp/claude-0/s/270297527662/scratchpad/d41/f-c4-ch04-t02/walk2/`; reader's drives
re-run and mine (wrong picks at follow-ups, 1800) in `…/f-c4-ch04-t02/drv/`.

| # | fixed | heard |
|---|---|---|
| A1 | s3 worked moved to the 4000-5000 line (its tick labels are numbers the lesson and kit say; W4 refused 6200…). Step asked as "Das barabar chhalaangon mein, ek chhalaang kitne ki hai?"; both steps' `resultBoard` and the own step's `board` are the line (step 100, marks 4300, 4800); told "4000 se ginein toh 4300 teesra nishaan hai, 4600 chhatha, aur 4800 aathvaan." | steady 74-82 |
| A2 | s3 remediation has its own board (0-4000, middle 2000) and a `say` on that line ("0 se 4000 ka beech 2000"), so the say no longer contradicts the screen and the follow-up keeps another object (0-6000). `viewCaption` added. | drive m3 46-50 |
| B1 | s2 e2 board: the four numbers with their "sau, dahaai". | steady 52 |
| B2 | Asked step's picture: "Ek aur line dekho: 0 se 50 tak, 10 barabar chhalaang, har chhalaang 5 ki." | drive steps |
| B3 | s2 c2 posed "Numbers ‖ Kram: bade se chhote". | steady 64 |
| B4 | "ank kamaaye" → "points jode"; "Bada khazana" → "Badi rakam kiske paas hai"; "Bhara hua" → "Kis mein motiyaan zyada hain". | drive hin |
| B5 | s3 e2 `targets` removed; `whyAlt` ("paas wahi hai jiski 1500 se doori kam ho: … teen sau …, … sirf ek sau") with `whyAltAsHelp`. 1800 now hears the verdict and her distance, not the 0-6000 remediation. | drive m5 40 |
| B6 | s2 remediation: its own example (5710 / 5170) and board; `sayAlt` money ("sau ke note") instead of e2's line of children. | offtopic 66-70 |
| B7 | s1 own-step `simpler`: whole tens (648 vs 642); worked `simpler`: place by place from the left, true at the problem too. s3 worked `simpler` ends on 4800 → 5000 only. | offtopic 36, steady 80 |
| B8 | Hindi forms keep the card's options and nouns (checker: a form may not say an accepted word the prompt does not); s3 e1 keeps "0 ke baad". Accepts added: agle wala / agla dabba / agle mein, Mohan ne, Neeli ki taraf, Sohan ne, pehle roz, 2000 ke kareeb, shuru ke kareeb, doosri ki. | drive acc: all correct but "jis roz 3104 aaye" (the form now says "din") and "aathvan" (now truly wrong) |

Main's addition: every option card's wrong pick hears a verdict and her mistake. The cards with a remediation keep it. Cards without one take `whyAltAsHelp` with a reason naming no option: s1 follow-ups ("5196 abhi baawan sau tak nahi pahuncha…", "2995 mein hazaar sirf do…"), the s3 follow-up, the teach-back and s3 e2. Heard: drives m1 8, m2 6, m3 48. The false "pichhle sawaal par wapas" (w14t) is gone with B5.

C fixed: C2 (span labels "7 chhalaang", "2 chhalaang" under M13), C3 (wrap names ordering), C4 (s3 c1 `whyAlt`), C5 (`problemAlt` says 10 barabar chhalaang), C7 (`asideReturn[0]`). Left: C1 (s1 e1's own-digit picture; S4-R7 lets it stand), C6 (s2 step picture shows only the said thousands: not wrong).

Keys re-solved: s3 asked step 100, own step 2, answer 4800 (line 4000-5000); s2 follow-up 8053, 8305, 8350 over its new say; s3 follow-up "0 ke paas" over 0-6000. Unchanged otherwise.

Checks: plain, --standard, --d36/--d32/--d33/--d34/--d35 --standard: 0 errors (merged checker 7a0944e20 and template 95cd18803); `--all` 0. `dry.sh`: matrix 0, check 0, gated 0 (pending: pointNoFit 9, thenHelpOtherBoard 4, ownStepWorkedHelp 1, returnColdAfterVerdict 1). Tests r8-script-cards-hear, r8-learning-d32-lists, r8-picture-turn, r7-board-ref: 58 pass, 0 fail. No M8a rows.

Commits: see the final message.

Second reader, hear first: steady 74-82 (s3 worked on the drawn line); drive m3 44-50 (s3 remediation and follow-up); offtopic 64-70 (s2 remediation); drive m5 38-42 (1800); steady 52 and 64 (B1, B3 boards); drive acc.
